# Backend (Supabase Edge Functions)

Runs on the Supabase project **aiphonecompare** (ref hpompriqkgekgsvhznci, us-east-1), in its own aiphonecompare schema (moved Dec 19 2026, approved by Nataya).

Until Dec 19 2026 it ran on the free project **raveaura** (ref muupitrhtaatzgaeghyg). That copy is left untouched as a backup until the cutover is verified. The live site keeps posting to raveaura until this branch is merged and deployed. The live Stripe webhook still points at raveaura's apc-stripe-webhook; changing it is a separate step that needs its own approval.

Vault secrets needed in hpompriqkgekgsvhznci (added by Nataya in the Supabase Dashboard, never in this repo): apc_resend_api_key and apc_stripe_webhook_secret. Until apc_resend_api_key exists there, leads are still saved and payload.internal_alert records "missing secret apc_resend_api_key".

### New capture sources (Dec 19 2026)

vendor_claim, calculator, price_alert, newsletter_buyer, newsletter_vendor (or newsletter plus edition). Same origin allowlist, honeypot (company_website), validation and rate limits. They **never email the person who submitted**; only the internal timothy@ alert is sent. Consent and claim data is stored in status, consented_at, consent_source, edition, trade, vendor_slug, work_email_domain_match and payload.consent. Vendor claims are stored as status = pending_review; earlier claims for the same vendor are counted in payload.claim (prior_claims, competing_claim, duplicate_same_email). A claim never changes a listing.

| Function | URL | What it does |
| --- | --- | --- |
| `apc-lead` | `https://hpompriqkgekgsvhznci.supabase.co/functions/v1/apc-lead` | Optional email form on `/overpaying/`. Origin allowlist, honeypot (`company_website`), validation, rate limits (5/hour per IP hash, 3/day per email, 300/day total). Inserts into `aiphonecompare.leads` (stage `lead`), then sends the welcome email via Resend from timothy@aiphonecompare.com and a heads-up to the same inbox. Also serves the stories list (`source=stories`) and the free call coverage check form on `/audit/` (`source=audit`, see below). |
| `apc-stripe-webhook` | `https://hpompriqkgekgsvhznci.supabase.co/functions/v1/apc-stripe-webhook` | Stripe endpoint `we_1UbSEjDIQTTGLh9lg8enVdWG` (`checkout.session.completed`). Verifies the signature, logs payments for the Industry spotlight (`plink_1UYUSEDIQTTGLh9lp7mhODhB`), Done-for-you (`plink_1UbSgxDIQTTGLh9lxuqafUsQ`, `plink_1UbSh6DIQTTGLh9lNnNdDoCZ`) Competitor teardown (`plink_1UbSr1DIQTTGLh9lGvqLAYW5`, custom field `company_website`) and monthly care plans (`plink_1UbnYBDIQTTGLh9lUfUU9cGw` Care $199/mo, `plink_1UbnYCDIQTTGLh9l8QoG2G4u` Care Plus $299/mo, custom field `business_name`) as `source=stripe`, `stage=active_client` (one row per checkout session), and sends the matching thank-you, intake or care-plan welcome email (access instructions and the billing portal). Only `checkout.session.completed` is handled, so renewals do not trigger another welcome email. |

### `source=audit` (free call coverage check)

Same origin allowlist, honeypot (`company_website`, which is **not** the business website) and per-IP / per-email limits, plus 50 checks/day total. Requires `email`, `business` and `site_url` (http(s), scheme added if missing, max 200 chars); `name` is optional. `industry` is one of `dental`, `legal`, `home-services`, `med-spa`, `medical`, `hvac`, `roofing`, `plumbing`, `other` (anything else is stored as `other`). Stores `payload.audit = { site_url, requested_at }`, sends the "Your free call coverage check is confirmed" email, and sends timothy@aiphonecompare.com a "New call coverage check: <business> (<industry>)" email with every field so the public-info review can be run. Field errors come back as `400 { error: "email" | "business" | "site_url" }`. Other sources are unchanged. We never place a test call.

The page is gated by `AUDIT_LIVE` in `src/lib/audit.mjs`: while false it builds and the form works, but it is noindex and unlinked. When true, it is indexable, in the sitemap, and linked from the home, done-for-you, industry and footer pages.

Both are deployed with `verify_jwt = false` because they do their own checks (origin/honeypot/rate limit, or the Stripe signature).

Secrets live in Supabase Vault (`apc_resend_api_key`, `apc_stripe_webhook_secret`) and are read over the built-in `SUPABASE_DB_URL` connection. Nothing secret is in this repo.

Deploy: Supabase connector `deploy_edge_function` with files `<name>/index.ts` and `_shared/common.ts`, entrypoint `<name>/index.ts`, `verify_jwt: false`.
