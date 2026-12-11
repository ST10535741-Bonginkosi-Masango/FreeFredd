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

## 3. Obtain consent before sending texts

The current site does not send SMS messages. Before enabling texts:

- Obtain a clear, affirmative opt-in before sending; explain the sender, message purpose, and
  expected frequency at the point of consent.
- Do not treat a submitted phone number, an existing relationship, or consent to another feature
  as permission to send texts.
- Keep a minimal record of when, how, and for what purpose consent was given, and make opt-out
  instructions clear in messages.
- Honour opt-outs promptly and prevent further sends for that purpose. Review applicable
  messaging and privacy requirements before launch.

## 4. Enforce row-level authorization

The current site has no accounts or persistent user data. Before adding them:

- Authorize every read and write on the server using the authenticated identity; never trust an
  owner or account ID supplied by the browser as proof of access.
- For a database with row-level security, enable policies for every user-scoped table and default
  to denying access unless a policy explicitly permits it.
- If using a store without native row-level security, enforce the equivalent ownership check in
  every server-side query and mutation.
- Test anonymous access, access to another user’s records, and privileged server credentials.
  Keep privileged credentials out of browser code.

## 5. Protect children’s information

The current site has no age-gating, account, or child-specific feature. Before a feature may
collect information from children:

- Decide whether children are likely to use it and minimize collection; do not request sensitive
  details unless the feature has a documented need and safeguards.
- Use age-appropriate explanations and obtain and verify parental consent or authorization where
  required before collection or sharing.
- Define retention, deletion, access, and escalation procedures suitable for the feature.
- Review the laws and platform requirements that apply to the intended audience and locations.
  Parental consent alone does not establish that a feature is appropriate or compliant.

## 6. Put server-side limits on SMS

The current site has no SMS endpoint or messaging provider. Before enabling texts:

- Apply finite server-side quotas and cooldowns across relevant dimensions, such as account,
  destination number, source network, and service-wide volume.
- Make retries safe: deduplicate requests and prevent repeated sends from refreshes or automated
  clients.
- Add provider spend thresholds and a circuit breaker that stops sends when limits are reached.
- Monitor rejected and unusual send patterns without logging message contents or unnecessary
  personal data. Do not rely on browser-side throttling.

## 7. Avoid third-party font requests

The current CSS uses a system font stack and does not request Google Fonts. Before adding a web
font:

- Prefer system fonts or bundle a properly licensed font with the site so rendering does not
  contact a font provider.
- If an external font service is proposed, assess its privacy impact, disclose it in the privacy
  notice, and verify that the request is necessary.
- Keep an automated browser check that fails if the site starts requesting font assets from
  `fonts.googleapis.com` or `fonts.gstatic.com`.

## 8. Bound third-party spending

The current site has no paid API or metered provider integration. Before adding one:

- Set finite usage quotas and provider-side hard limits where available; do not rely on budget
  alerts alone to stop consumption.
- Configure budget alerts at actionable thresholds and assign an owner to respond to them.
- Restrict credentials and enabled services to the minimum required, and separate development
  from production billing.
- Provide a tested kill switch or disable path for unexpected usage. Treat provider cost estimates
  as estimates, not guaranteed caps.

## 9. Avoid biometric collection by default

The current site does not use a camera or process face scans or other biometric data. Before
considering biometric processing:

- Document why it is necessary and proportionate, assess the risks, and offer a practical
  non-biometric alternative.
- Explain the specific data, purpose, retention, and sharing in clear language and obtain explicit,
  informed consent where appropriate. Consent alone does not establish that processing is lawful.
- Minimize collection and retention; define access controls, deletion, and incident handling before
  any data is captured.
- Obtain specialist privacy and legal review for the jurisdictions and populations involved.

## 10. Keep chatbot policy answers grounded

The current site has no chatbot or generated policy answers. Before adding one:

- Treat approved, maintained policy pages as authoritative; do not let generated text create or
  change policy.
- Ground answers in current, approved sources and show links and relevant dates so contributors
  can verify them.
- Say when no reliable source is available, avoid guessing about legal rights or obligations, and
  route high-impact questions to a maintainer.
- Clearly identify AI-generated responses and provide a way to report inaccurate or outdated
  answers.
