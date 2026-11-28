## Application rules
- Keep business schedules, status definitions and analytics in the Lobos domain module so all views and tests use the same rules.
- Load private workspace data through authenticated server functions and enforce team scope in database policies; never trust a UI role for authorization.
- Store permissions separately from profiles; only the gestor can create or change team access through validated privileged operations.
- Username credentials map to normalized synthetic addresses; do not offer email recovery for these accounts.
- The public home is a clearly labeled fictitious demonstration; real records live only beneath the authenticated layout.
