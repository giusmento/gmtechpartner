# Products — GM Tech Partner

Last updated: 2026-12-20

What we build and release ourselves, in two categories:
- **Services:** online services with a free tier and paid plans.
- **Open source:** libraries and frameworks released under an open source licence.

For client work see [success_story.md](success_story.md); for people see [team.md](team.md).
The website ([products.html](../products.html)) shows only entries marked `Publishable: Yes`.

## Index

| ID | Name | Category | Type | Pricing / License | Link | Publishable |
|----|------|----------|------|-------------------|------|-------------|
| PR-01 | Replyvivo | Service | SaaS | Free tier + paid plans | replyvivo.it | Yes |
| PR-02 | WillowID | Service | SaaS | Free tier + paid plans | willowid.com | Yes |
| PR-03 | MangoJS | Open source | Framework | MIT | github.com/theunionsquare/mangojs | Yes |

**Allowed values**
- **Category:** Service · Open source
- **Type:** SaaS · Library · Framework · Tool
- **Status:** Active · Beta · Experimental · Archived
- **Pricing** (services): Free · Free tier + paid plans · Paid
- **License** (open source): SPDX name (MIT, Apache-2.0, …)
- **Publishable:** Yes · No

---

## Template

```markdown
### PR-XX — Name
- **Name:** name shown on the website
- **Category:** Service | Open source
- **Tagline:** one line
- **Type:** SaaS | Library | Framework | Tool
- **Status:** Active | Beta | Experimental | Archived
- **Pricing:** (services) Free | Free tier + paid plans | Paid
- **License:** (open source) SPDX name
- **Website:** URL
- **Repository:** (open source) URL
- **Package:** (open source) registry name, if any
- **Publishable:** Yes | No
- **Description:** what it is and who it is for (2–3 sentences)
- **Features:** 3–6 bullets
- **Stack:** technologies
- **Notes:**
```

---

## Entries

### PR-01 — Replyvivo
- **Name:** Replyvivo
- **Category:** Service
- **Tagline:** Answer every customer on WhatsApp, day and night.
- **Type:** SaaS
- **Status:** Active
- **Pricing:** Free tier + paid plans
- **Website:** https://replyvivo.it
- **Publishable:** Yes
- **Description:** AI agents that reply to customer chats on WhatsApp Business and Telegram, with a shared live inbox where staff can watch and take over any conversation. Built for businesses that handle customer chat, such as hotels, restaurants, clinics, sales and support teams.
- **Features:**
  - AI agents reply in seconds, following the persona, tone and rules you define
  - Human takeover from the live inbox, with hand-back to the agent
  - Bring your own OpenAI, Anthropic, Google or OpenRouter key
  - Contact memory across channels and knowledge upload (PDF, text)
  - Usage per reply: model, tokens, cost
  - Playground to test agents before going live; connectors such as Gmail and calendar booking
- **Stack:** to be confirmed

### PR-02 — WillowID
- **Name:** WillowID
- **Category:** Service
- **Tagline:** Passwordless identity for multi-application platforms.
- **Type:** SaaS
- **Status:** Active
- **Pricing:** Free tier + paid plans
- **Website:** https://willowid.com
- **Publishable:** Yes
- **Description:** identity infrastructure for B2B products that run more than one customer-facing app. Passwordless by default and SSO-ready for every app, with each application's users kept isolated.
- **Features:**
  - Passwordless sign-in with passkeys (FIDO2 / WebAuthn): Touch ID, Face ID, Windows Hello, security keys and synced passkeys
  - Single sign-on with any standards-compliant SAML 2.0 or OIDC provider, plus Google Workspace
  - One tenant, isolated applications: each app has its own users, SSO and MFA policy
  - Full login audit trail and consent tracking
  - MFA and role-based access control (RBAC)
  - Live OpenAPI reference for direct integration
- **Stack:** SAML 2.0 · OIDC · OAuth · FIDO2 / WebAuthn

### PR-03 — MangoJS
- **Name:** MangoJS
- **Category:** Open source
- **Tagline:** The AI-first backend framework for Node.js.
- **Type:** Framework
- **Status:** Active
- **License:** MIT
- **Website:** https://mangojs.tech
- **Repository:** https://github.com/theunionsquare/mangojs
- **Package:** `@theunionsquare/mangojs-core` (npm)
- **Publishable:** Yes
- **Description:** a lightweight Node.js backend framework built on onion architecture and dependency injection, with a built-in handbook of patterns that AI coding agents can read. Describe a service in plain English and get a scaffolded API that follows the framework's conventions.
- **Features:**
  - AI-first development: built-in handbook and patterns for code generation
  - Onion architecture: controllers → services → database
  - Dependency injection with Inversify; TypeScript with shipped types
  - Connection factories for PostgreSQL, CockroachDB and MongoDB
  - Auto-generated Swagger docs, error handling, logging and auth decorators
  - BullMQ queues and cron scheduling
- **Stack:** Node.js · TypeScript · Express · TypeORM · Inversify · BullMQ
