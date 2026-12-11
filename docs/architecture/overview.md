# Architecture overview

FreeFredd begins as an Astro application using TypeScript, custom CSS and the Cloudflare adapter.

The first release should favour simple, content-driven pages. Add persistent storage, authentication, uploads and external integrations only when a validated feature requires them.

## Application boundaries

- src/pages: route entry points.
- src/layouts: shared page shells.
- src/components: reusable interface components.
- src/content: editorial and project content.
- src/styles: global styles and design tokens.
- src/assets: bundled static assets.
- tests: unit and browser-level tests.

## Future backend options

Cloudflare D1, R2 and GitHub integration may support future features. They are not dependencies of the initial foundation.

Before adding an integration or collecting sensitive information, follow the applicable
[security and privacy readiness requirements](../security/readiness.md).

## Quality gates

Every pull request should pass type/content checks, linting, formatting, unit tests and a production build.
