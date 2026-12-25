# AFINDOBOT

**Discover. Compare. Connect.**

AFINDOBOT is a Telegram-first product experience bringing product discovery, trustworthy price comparison, and digital identity into one cohesive Mini App.

## Product areas

- **Discover** — search by text or image and identify products and objects.
- **Compare** — compare verified offers across Iranian stores first, with international sources as a fallback.
- **Connect** — create and share a customizable digital profile and business card.

## Project structure

- `src/` — React + TypeScript Mini App frontend.
- `index.html` — application entry document.
- `vite.config.ts` — Vite development/build configuration.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Current implementation status

The initial frontend foundation is being built. UI interactions and local previews are client-side only at this stage. Telegram authentication, verified product search, live merchant pricing, persistence, profile publishing, and QR generation must be connected to trusted backend services before they are presented as live features.

## Security

Never commit Telegram bot tokens, API keys, passwords, private user data, or deployment credentials. Store secrets in the platform's secure environment configuration.
