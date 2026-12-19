-- Applied 2026-12-19 to Supabase project "aiphonecompare" (ref hpompriqkgekgsvhznci).
-- Moves the aiphonecompare leads backend out of the raveaura project into its own
-- project (approved by Nataya, Dec 19 2026). Same tables and rules as
-- 20261113_aiphonecompare_leads.sql, plus consent and vendor-claim columns.
-- RLS is on with no policies: only the edge functions (server-side DB
-- connection) can read or write. raveaura keeps its copy untouched as a backup.
create schema if not exists aiphonecompare;
revoke all on schema aiphonecompare from public, anon, authenticated;

create table aiphonecompare.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  name text check (char_length(name) <= 120),
  business text check (char_length(business) <= 160),
  industry text check (char_length(industry) <= 60),
  source text not null default 'overpaying' check (char_length(source) <= 40),
  stage text not null default 'lead' check (stage in ('lead','ready','in_progress','delivered','proposal','active_client')),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  -- Consent and claim metadata (new Dec 19 2026). All nullable so migrated rows are unchanged.
  status text check (status is null or status in ('pending_review','confirmed','rejected','subscribed')),
  consented_at timestamptz,
  consent_source text check (consent_source is null or char_length(consent_source) <= 60),
  edition text check (edition is null or edition in ('buyer','vendor')),
  trade text check (trade is null or char_length(trade) <= 60),
  vendor_slug text check (vendor_slug is null or vendor_slug ~ '^[a-z0-9-]{1,80}$'),
  work_email_domain_match boolean
);
create index leads_email_idx on aiphonecompare.leads (lower(email));
create index leads_created_idx on aiphonecompare.leads (created_at desc);
create unique index leads_stripe_session_uidx on aiphonecompare.leads ((payload->>'stripe_session_id')) where source = 'stripe';
create index leads_vendor_claim_idx on aiphonecompare.leads (vendor_slug, created_at desc) where source = 'vendor_claim';
create index leads_status_idx on aiphonecompare.leads (status) where status is not null;
alter table aiphonecompare.leads enable row level security;
alter table aiphonecompare.leads force row level security;

create table aiphonecompare.rate_limits (
  key text not null,
  hit_at timestamptz not null default now()
);
create index rate_limits_key_idx on aiphonecompare.rate_limits (key, hit_at desc);
alter table aiphonecompare.rate_limits enable row level security;

revoke all on all tables in schema aiphonecompare from public, anon, authenticated;
alter default privileges in schema aiphonecompare revoke all on tables from public, anon, authenticated;

-- Secrets live in Supabase Vault of this project (NOT in this repo):
--   apc_resend_api_key         sending-only Resend key restricted to aiphonecompare.com
--   apc_stripe_webhook_secret  signing secret for the Stripe webhook
