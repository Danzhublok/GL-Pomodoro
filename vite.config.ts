import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

function readEnvFile(filename: string): Record<string, string> {
  const path = resolve(process.cwd(), filename);
  if (!existsSync(path)) return {};

  return Object.fromEntries(
    readFileSync(path, "utf8")
      .split(/\r?\n/)
      .flatMap((line) => {
        const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line.trim());
        if (!match) return [];

        const key = match[1];
        const rawValue = match[2];
        if (key === undefined || rawValue === undefined) return [];

        let value = rawValue.trim();
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1).replace(/\\n/g, "\n").replace(/\\r/g, "\r");
        } else if (value.startsWith("'") && value.endsWith("'")) {
          value = value.slice(1, -1);
        } else {
          value = value.replace(/\s+#.*$/, "");
        }

        return [[key, value]];
      }),
  );
}

function loadProjectEnv(mode: string) {
  const env = {
    ...readEnvFile(".env"),
    ...readEnvFile(".env.local"),
    ...readEnvFile(`.env.${mode}`),
    ...readEnvFile(`.env.${mode}.local`),
  };

  for (const name of [
    "SUPABASE_URL",
    "SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "VITE_SUPABASE_URL",
    "VITE_SUPABASE_PUBLISHABLE_KEY",
    "VITE_SUPABASE_PROJECT_ID",
  ]) {
    const value = env[name];
    if (value) process.env[name] = value;
  }
}

export default defineConfig(({ mode }) => {
  loadProjectEnv(mode);

  return {
    plugins: [
      tailwindcss(),
      tsconfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({ server: { entry: "server" } }),
      nitro({ preset: "node-server" }),
      react(),
    ],
  };
});
