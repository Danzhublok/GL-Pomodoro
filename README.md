# GL · Gestão Comercial

Painel de gestão comercial com acessos individuais para consultores, gerentes e gestor.

## Desenvolvimento local

Requisitos: Node.js e npm.

```sh
npm install
npm run dev
```

Configure `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` no `.env`, junto com as variáveis `VITE_` equivalentes para o cliente web. Chaves administrativas devem ficar apenas no `.env.local` e nunca no navegador.
