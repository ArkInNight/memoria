# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Reverse: 1999 players on the **Global (EN) server** (confirmed by the owner). Memoria is published as a community tool; multiple profiles let one person archive several game accounts. The recurring problem it solves: the official in-game summon history expires after roughly 90 days, so anything not saved is lost forever.

## Product Purpose

Memoria is a **permanent summon archive** for Reverse: 1999. It imports the official summon history (URL or JSON via the Marconi Link Grabber), stores every summon locally forever, computes pity / rate-on / guarantee at import time, and presents account-level statistics, per-banner detail, and the full banner archive. Success means the archive is trustworthy (nothing lost, nothing fabricated), fast to read, and cheap to maintain as new game versions ship.

## Positioning

A neighboring tracker (Timekeeper, Kornblume) could copy the statistics, but not the combination: **a permanent, private, local-first archive that lives entirely in the user's browser** — no backend, no account, no upload; append-only imports (duplicates ignored, existing history never deleted); pity and guarantee state computed once at write time and never recalculated. Offline-capable, exportable as JSON backup.

## Operating Context

- **Import ritual:** run the Marconi Link Grabber → copy the temporary summon URL → paste into Memoria → import. URLs carry short-lived auth tokens, so automatic sync is intentionally unsupported; users regenerate a URL each time they want to update.
- **Deployment:** static SPA on Vercel plus a single proxy function (`api/proxy.ts`) whose only job is fetching official summon-history URLs (handles expired-link errors).
- **Data maintenance (out-of-repo, gitignored):** `tools/update.py` scrapes Prydwen and the wikis into `raw/`, and catalogs are refreshed from it. Local-only project knowledge also includes `AGENTS.md`, `skills.md`, and `docs/summon-mechanic.md`.

## Capabilities and Constraints

- **Profiles** are game accounts; data is isolated per profile; profiles can be archived and restored.
- **Imports are append-only:** only new summons are stored, duplicates are ignored, existing history is never deleted; every import session is logged (imported / duplicate / failed counts).
- **Manual summon recording** for pulls made outside the official history window.
- **Write-time truth:** pity, rate-on/off, and guarantee are computed by `summonStore` during writes using pure algorithms in `src/core/summon-engine.ts`, and are never recalculated on read. This keeps the archive permanent and internally consistent.
- **Banner mechanics have one source of truth:** `docs/summon-mechanic.md`, maintained out-of-repo (gitignored; absent from this working copy). Mechanics are never implemented in application code; new banner mechanics update the doc, not core logic.
- **Share cards** render client-side (`html-to-image`); **backups** are full JSON export/import of the archive.
- **Catalog state (open gap):** `src/data/*` currently holds 199 banners / 138 characters sourced from CN game data (v3.9) with a CN→EN name map, while the confirmed product direction is **Global-focused**. Aligning catalogs to the Global server is an explicitly undecided product fact, not an instruction to silently re-scope.
- Past the dummy-data phase: features run on real user data; no dependence on game art assets (image fallbacks are part of the UI contract).

## Brand Commitments

- Name: **Memoria** (GitHub: `ArkInNight/memoria`).
- Durable constraint from the project's own conventions: the interface stays clean, modern, fast, and data-focused; desktop-first, mobile-friendly; no unnecessary visual clutter; readability and usability first.

## Evidence on Hand

- `README.md` (English) and `CHANGELOG.md` (Keep a Changelog format; v0.2.0 shipped).
- App assets: `public/favicon.svg`, `public/icons.svg`, splash/share art. Tutorial screenshot slots under `public/images/tutorial/` are **placeholders with graceful fallbacks — future work must not fabricate real screenshots**.
- Scraped reference data under `raw/` (prydwen, wiki, github, ingame) and the scraper in `tools/` (gitignored, out-of-repo).
- No testimonials, press, or user research exist; none may be invented.

## Product Principles

1. **Permanence first.** An imported summon is permanent; history is never deleted or silently rewritten.
2. **Write-time truth.** Pity, rate-on, and guarantee are computed once at import and never recomputed on read.
3. **Local-first privacy.** The archive lives in the user's browser; nothing is uploaded; the server exists only as an import proxy.
4. **Mechanics live in documents, not code.** Banner rules change in `summon-mechanic.md`; core logic stays stable across game versions.
5. **Data-focused clarity.** Fast, readable, uncluttered surfaces that put summon data first.
