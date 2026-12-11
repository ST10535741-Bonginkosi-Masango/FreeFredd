# Security and privacy readiness

These are implementation requirements for features FreeFredd may add later, not claims that
unbuilt integrations are already protected. Reassess the controls and applicable obligations
before collecting personal data or connecting a provider.

## 2. Keep API secrets out of browser code

The current site has no API integration or client-side secret. Before adding one:

- Keep provider credentials in server-only runtime configuration and code; never embed them in
  markup, client scripts, committed files, or build output.
- Treat Astro variables with the `PUBLIC_` prefix as public. Do not put credentials in them.
- If a browser needs a provider capability, route the request through a server endpoint that
  checks authorization, validates input, and limits the capability it exposes.
- Scope and rotate credentials, and keep local secret files out of version control.
