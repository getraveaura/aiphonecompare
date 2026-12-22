// POST /functions/v1/apc-lead
// Inserts an aiphonecompare lead (from the free overpaying check) and sends
// the welcome email right away. Abuse protection: origin allowlist, honeypot,
// strict validation, and per-IP / per-email / global rate limits.
// source "audit" (free call coverage check form on /audit/) has its own branch
// below; every other source follows the original overpaying/stories path.
// New capture sources (vendor_claim, calculator, price_alert, newsletter_*)
// are handled by handleNewSource and never email the submitter.
import { button, esc, json, sendEmail, sha256, shell, sql, SITE } from "../_shared/common.ts";
import { consentEditions, newsletterRows, primaryEdition } from "../_shared/capture-consent.mjs";

const ALLOWED_ORIGINS = new Set([
  "https://aiphonecompare.com",
  "https://www.aiphonecompare.com",
  "https://getraveaura.github.io",
  "http://localhost:4321",
  "http://127.0.0.1:4321",
]);
const INDUSTRIES = new Map([
  ["all", "All industries"],
  ["dental", "Dental"],
  ["legal", "Legal"],
  ["plumbing", "Home services"],
  ["medical", "Medical"],
  ["hvac", "HVAC"],
  ["roofing", "Roofing"],
  ["other", "Other"],
  ["home-services", "Home services"],
  ["med-spa", "Med spa"],
]);
// Industries the audit form accepts (keys of INDUSTRIES above).
const AUDIT_INDUSTRIES = new Set(["dental", "legal", "home-services", "med-spa", "medical", "hvac", "roofing", "plumbing", "other"]);
const EMAIL_RE = /^[^@\s<>"']{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;

function cors(origin: string | null): Record<string, string> {
  const allow = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://aiphonecompare.com";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function cleanText(v: unknown, max: number): string {
  return String(v ?? "").replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, max);
}
function num(v: unknown, min: number, max: number): number | null {
  const n = Number(v);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
}
function usd(n: number): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

async function rateLimited(keys: [string, number, string][]): Promise<boolean> {
  // keys: [key, max hits, window]
  for (const [key, max, window] of keys) {
    const rows = await sql`select count(*)::int as n from aiphonecompare.rate_limits where key = ${key} and hit_at > now() - ${window}::interval`;
    if ((rows[0]?.n ?? 0) >= max) return true;
  }
  for (const [key] of keys) await sql`insert into aiphonecompare.rate_limits (key) values (${key})`;
  if (Math.random() < 0.05) await sql`delete from aiphonecompare.rate_limits where hit_at < now() - interval '2 days'`;
  return false;
}

// Audit website: http(s) only, scheme added when missing, max 200 characters.
function auditWebsite(v: unknown): string {
  const raw = String(v ?? "").trim();
  if (!raw || /\s/.test(raw) || raw.length > 300) return "";
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    if (u.username || u.password) return "";
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(u.hostname)) return "";
    return u.href.length <= 200 ? u.href : "";
  } catch {
    return "";
  }
}

async function handleAudit(body: Record<string, unknown>, req: Request, headers: Record<string, string>): Promise<Response> {
  const email = cleanText(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "email" }, 400, headers);
  const business = cleanText(body.business, 120);
  if (!business) return json({ ok: false, error: "business" }, 400, headers);
  const siteUrl = auditWebsite(body.site_url);
  if (!siteUrl) return json({ ok: false, error: "site_url" }, 400, headers);
  const name = cleanText(body.name, 60);
  const industry = AUDIT_INDUSTRIES.has(String(body.industry)) ? String(body.industry) : "other";
  const industryLabel = INDUSTRIES.get(industry)!;

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ipHash = (await sha256(`apc:${ip}`)).slice(0, 32);
  const emailHash = (await sha256(`apc:${email}`)).slice(0, 32);
  if (await rateLimited([
    [`ip:${ipHash}`, 5, "1 hour"],
    [`email:${emailHash}`, 3, "1 day"],
    ["audit-global", 50, "1 day"],
    ["global", 300, "1 day"],
  ])) {
    return json({ ok: false, error: "rate_limited" }, 429, headers);
  }

  const requestedAt = new Date().toISOString();
  const payload = {
    audit: { site_url: siteUrl, requested_at: requestedAt },
    user_agent: cleanText(req.headers.get("user-agent"), 200),
    welcome_email: null,
  };
  const inserted = await sql`
    insert into aiphonecompare.leads (email, name, business, industry, source, stage, payload)
    values (${email}, ${name || null}, ${business}, ${industry}, 'audit', 'lead', ${sql.json(payload)})
    returning id`;
  const leadId = inserted[0].id as string;

  const hi = name ? `Hi ${esc(name)},` : "Hi there,";
  const checks = [
    "Click-to-call on mobile",
    "Hours on the website",
    "After-hours instructions",
    "Online booking",
    "Chat or text options",
    "Contact form",
    "Google Business Profile",
    "What public reviews say about reaching you by phone",
  ];
  const html = shell(`
<p>${hi}</p>
<p>Thanks for requesting a free call coverage check for <strong>${esc(business)}</strong>. You're all set.</p>
<p><strong>What happens next</strong></p>
<p>Within 1 business day, we'll review your public website, Google Business Profile and public reviews — we never place a test call — and email you a one-page report.</p>
<p><strong>What we review</strong></p>
<ul style="padding-left:18px;margin:8px 0 16px 0;">${checks.map((c) => `<li style="margin:4px 0;">${esc(c)}</li>`).join("")}</ul>
<p>Each finding is framed as an opportunity, with the simplest next step we know, so the report is useful whatever you decide to do next.</p>
${button(`${SITE}/done-for-you/`, "See how done-for-you setup works")}
<p>Reply any time with questions. I read every reply.</p>
<p>Timothy<br><span style="color:#6b6b66;">aiphonecompare.com</span></p>`);
  const text = [
    name ? `Hi ${name},` : "Hi there,",
    "",
    `Thanks for requesting a free call coverage check for ${business}. You're all set.`,
    "",
    "What happens next:",
    "Within 1 business day, we'll review your public website, Google Business Profile and public reviews — we never place a test call — and email you a one-page report.",
    "",
    "What we review:",
    ...checks.map((c) => `- ${c}`),
    "",
    "Each finding is framed as an opportunity, with the simplest next step we know.",
    "",
    "Reply any time with questions. I read every reply.",
    "",
    "Timothy",
    "aiphonecompare.com",
  ].join("\n");
  const sent = await sendEmail({
    to: email,
    subject: "Your free call coverage check is confirmed",
    html,
    text,
    tags: [{ name: "type", value: "welcome" }, { name: "source", value: "audit" }],
  });
  await sql`update aiphonecompare.leads set payload = payload || ${sql.json({ welcome_email: { ...sent, at: new Date().toISOString() } })} where id = ${leadId}`;

  // Internal heads-up with every field, so we can run the public-info check.
  await sendEmail({
    to: "timothy@aiphonecompare.com",
    subject: `New call coverage check: ${business} (${industryLabel})`,
    html: shell(`<p>New call coverage check ${esc(leadId)}.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px;">
<tr><td style="padding:4px 12px 4px 0;color:#6b6b66;">Business</td><td>${esc(business)}</td></tr>
<tr><td style="padding:4px 12px 4px 0;color:#6b6b66;">Industry</td><td>${esc(industryLabel)}</td></tr>
<tr><td style="padding:4px 12px 4px 0;color:#6b6b66;">Website</td><td><a href="${esc(siteUrl)}">${esc(siteUrl)}</a></td></tr>
<tr><td style="padding:4px 12px 4px 0;color:#6b6b66;">Email</td><td>${esc(email)}</td></tr>
<tr><td style="padding:4px 12px 4px 0;color:#6b6b66;">Name</td><td>${esc(name || "(not given)")}</td></tr>
<tr><td style="padding:4px 12px 4px 0;color:#6b6b66;">Requested</td><td>${esc(requestedAt)}</td></tr>
</table>
<p>Confirmation email: ${sent.ok ? "sent" : "FAILED " + esc(sent.error)}</p>`),
    text: `New call coverage check ${leadId}\nBusiness: ${business}\nIndustry: ${industryLabel}\nWebsite: ${siteUrl}\nEmail: ${email}\nName: ${name || "(not given)"}\nRequested: ${requestedAt}\nConfirmation email: ${sent.ok ? "sent" : "FAILED"}`,
    tags: [{ name: "type", value: "internal" }],
  }).catch(() => null);

  return json({ ok: true, welcome: sent.ok }, 200, headers);
}


// ---------------------------------------------------------------------------
// New capture sources (Dec 19 2026): vendor_claim, calculator, price_alert,
// newsletter_buyer, newsletter_vendor ("newsletter" + edition also accepted).
// These NEVER email the person who submitted: no welcome, result, newsletter or
// alert email goes out until a CAN-SPAM mailing address is confirmed and the
// first send is approved. Only the internal timothy@ alert is sent, and only
// when apc_resend_api_key is in this project's Vault. Claims are stored as
// status "pending_review" and never change a listing.
const NEW_SOURCES = new Set(["vendor_claim", "calculator", "price_alert", "newsletter_buyer", "newsletter_vendor"]);
const VENDOR_DOMAINS = new Map<string, string>([
  ["smith-ai", "smith.ai"],
  ["goodcall", "goodcall.com"],
  ["dialzara", "dialzara.com"],
  ["ruby", "ruby.com"],
  ["justcall", "justcall.io"],
  ["arini", "arini.ai"],
  ["weave", "getweave.com"],
  ["peerlogic", "peerlogic.com"],
  ["viva-ai", "getviva.ai"],
  ["dentina", "dentina.ai"],
  ["keragon", "keragon.com"],
  ["rondah-ai", "rondah.ai"],
  ["nexhealth", "nexhealth.com"],
  ["mango-voice-margo", "mangovoice.com"],
  ["voicestack", "voicestack.com"],
  ["dental-intelligence", "dentalintel.com"],
  ["lexidesk", "lexidesk.ai"],
  ["abby-connect", "abby.com"],
  ["rosie", "heyrosie.com"],
  ["my-ai-front-desk", "myaifrontdesk.com"],
  ["legalclerk-ai", "legalclerk.ai"],
  ["hona-voice-ai", "hona.com"],
  ["nextphone", "getnextphone.com"],
  ["avoca", "avoca.ai"],
  ["sameday-ai", "sameday.ai"],
  ["oncrew", "oncrew.ai"],
  ["pickupbell", "pickupbell.com"],
  ["turnkey-dispatch", "turnkeydispatch.com"],
  ["upfirst", "upfirst.ai"],
  ["byvoice", "byvoice.io"],
  ["allo", "withallo.com"],
  ["futuro-ai", "futurocorp.com"],
  ["serviceagent", "serviceagent.ai"],
  ["bland-ai", "bland.ai"],
  ["the-dbt-ai", "thedbt.ai"],
  ["jobber-ai-receptionist", "getjobber.com"],
  ["housecall-pro-csr-ai", "housecallpro.com"],
  ["servicetitan-ai-voice-agent", "servicetitan.com"],
  ["agentzap", "agentzap.ai"],
  ["elevenlabs-ai-receptionist", "elevenlabs.io"],
  ["phonely", "phonely.ai"],
  ["assort-health", "assorthealth.com"],
  ["synthflow", "synthflow.ai"],
  ["parakeet-health", "parakeethealth.com"],
  ["zinng-ai", "zinng.ai"],
  ["marlie-ai", "marlie.ai"],
  ["autoleap-air", "autoleap.com"],
  ["shopmonkey-concierge", "shopmonkey.io"],
  ["callpad", "callpad.ai"],
  ["glossgenius-reception", "glossgenius.com"],
  ["avec-peanut", "avecpeanut.com"],
  ["after-hours-ai", "afterhai.com"],
  ["callflo", "callflo.ai"],
  ["ringcentral-ai-receptionist", "ringcentral.com"],
  ["skipcalls", "skipcalls.com"],
  ["ai-receptionist", "ai-receptionist.com"],
  ["merrows", "merrows.ai"],
  ["cloudtalk-ai-receptionist", "cloudtalk.io"],
]);
const TRADES = new Set([
  "all", "dental", "medical", "legal", "plumbing", "hvac", "roofing", "home-services",
  "med-spa", "chiropractic", "auto-repair", "property-management", "other",
]);
const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "outlook.com", "hotmail.com", "live.com",
  "icloud.com", "me.com", "aol.com", "proton.me", "protonmail.com", "msn.com",
]);

function baseDomain(host: string): string {
  const parts = host.toLowerCase().replace(/\.$/, "").split(".").filter(Boolean);
  return parts.length > 2 ? parts.slice(-2).join(".") : parts.join(".");
}

function truthy(v: unknown): boolean {
  return v === true || v === "true" || v === "on" || v === "yes" || v === 1;
}

function resolveNewSource(body: Record<string, unknown>): string {
  const raw = cleanText(body.source, 40);
  if (raw === "newsletter") return cleanText(body.edition, 20) === "vendor" ? "newsletter_vendor" : "newsletter_buyer";
  return raw;
}

async function handleNewSource(source: string, body: Record<string, unknown>, req: Request, headers: Record<string, string>): Promise<Response> {
  const email = cleanText(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "email" }, 400, headers);
  const name = cleanText(body.name, 60);
  const business = cleanText(body.business, 120);
  const vendorSlug = cleanText(body.vendor_slug, 80).toLowerCase();
  const tradeRaw = cleanText(body.trade ?? body.industry, 60).toLowerCase();
  const trade = TRADES.has(tradeRaw) ? tradeRaw : null;
  const emailDomain = email.split("@")[1] ?? "";

  if ((source === "vendor_claim" || source === "price_alert") && !VENDOR_DOMAINS.has(vendorSlug)) {
    return json({ ok: false, error: "vendor_slug" }, 400, headers);
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ipHash = (await sha256(`apc:${ip}`)).slice(0, 32);
  const emailHash = (await sha256(`apc:${email}`)).slice(0, 32);
  if (await rateLimited([
    [`ip:${ipHash}`, 5, "1 hour"],
    [`email:${emailHash}`, 3, "1 day"],
    [`new:${source}`, 100, "1 day"],
    ["global", 300, "1 day"],
  ])) {
    return json({ ok: false, error: "rate_limited" }, 429, headers);
  }

  const now = new Date().toISOString();
  // Consent: the newsletter / price-alert opt-ins are separate checkboxes.
  // A dedicated newsletter signup is itself the opt-in.
  const isNewsletterSource = source === "newsletter_buyer" || source === "newsletter_vendor";
  const newsletterOptIn = isNewsletterSource || truthy(body.newsletter_opt_in);
  const priceAlertOptIn = source === "price_alert" || truthy(body.price_alert_opt_in);
  const consented = newsletterOptIn || priceAlertOptIn;
  // Editions this submission signs up for. A vendor_claim opt-in is the vendor
  // edition (Market Watch); calculator / price_alert opt-ins are the buyer edition.
  const editions: string[] = consentEditions(source, body);
  const bothEditions = (source === "newsletter_buyer" || source === "newsletter_vendor") && editions.length === 2;
  const edition: string | null = bothEditions ? "buyer" : primaryEdition(editions);
  const submissionId = bothEditions ? crypto.randomUUID() : null;
  const rowsToStore: { source: string; edition: string | null; submission_id?: string }[] = bothEditions
    ? newsletterRows(source, editions, submissionId as string)
    : [{ source, edition }];

  let status: string | null = consented ? "subscribed" : null;
  let domainMatch: boolean | null = null;
  const extra: Record<string, unknown> = {};

  if (source === "vendor_claim") {
    status = "pending_review";
    const vendorDomain = VENDOR_DOMAINS.get(vendorSlug) ?? "";
    domainMatch = Boolean(vendorDomain) && !FREE_MAIL.has(emailDomain) &&
      (emailDomain === vendorDomain || emailDomain.endsWith("." + vendorDomain) || baseDomain(emailDomain) === baseDomain(vendorDomain));
    const message = cleanText(body.message ?? body.update, 1500);
    const role = cleanText(body.role, 80);
    // Duplicate / competing claims: same vendor, earlier claim, different email.
    const prior = await sql`
      select count(*)::int as total,
             count(*) filter (where lower(email) <> ${email})::int as other_emails,
             count(*) filter (where lower(email) = ${email})::int as same_email
      from aiphonecompare.leads
      where source = 'vendor_claim' and vendor_slug = ${vendorSlug}`;
    const p = prior[0] ?? { total: 0, other_emails: 0, same_email: 0 };
    extra.claim = {
      message,
      role,
      vendor_domain: vendorDomain,
      email_domain: emailDomain,
      free_email_domain: FREE_MAIL.has(emailDomain),
      prior_claims: p.total,
      duplicate_same_email: p.same_email > 0,
      competing_claim: p.other_emails > 0,
      review: "pending_review: listing is not marked claimed or pricing verified until manually confirmed",
    };
  }

  if (source === "calculator") {
    const inputs = body.inputs && typeof body.inputs === "object" ? body.inputs as Record<string, unknown> : {};
    const cleanInputs: Record<string, number | null> = {};
    for (const [k, v] of Object.entries(inputs).slice(0, 12)) {
      const key = cleanText(k, 40).replace(/[^a-z0-9_]/gi, "");
      if (key) cleanInputs[key] = num(v, 0, 100000000);
    }
    extra.calculator = {
      page: cleanText(body.page, 120),
      inputs: cleanInputs,
      result_summary: cleanText(body.result_summary, 600),
    };
  }

  const payload = {
    ...extra,
    consent: {
      newsletter_opt_in: newsletterOptIn,
      price_alert_opt_in: priceAlertOptIn,
      consented_at: consented ? now : null,
      consent_source: consented ? source : null,
      edition,
      editions,
      submission_id: submissionId,
      trade,
      vendor_slug: vendorSlug || null,
    },
    page: cleanText(body.page, 120),
    user_agent: cleanText(req.headers.get("user-agent"), 200),
    submitter_email: "skipped: new capture sources never email the submitter",
    internal_alert: null as any,
  };

  // One row per edition for newsletter signups (both editions -> two rows that
  // share payload.consent.submission_id); every other source stores one row.
  const leadIds: string[] = [];
  for (const row of rowsToStore) {
    const rowPayload = {
      ...payload,
      consent: { ...payload.consent, edition: row.edition, consent_source: consented ? row.source : null },
    };
    const inserted = await sql`
      insert into aiphonecompare.leads
        (email, name, business, industry, source, stage, payload, status, consented_at, consent_source, edition, trade, vendor_slug, work_email_domain_match)
      values
        (${email}, ${name || null}, ${business || null}, ${trade}, ${row.source}, 'lead', ${sql.json(rowPayload as any)},
         ${status}, ${consented ? now : null}, ${consented ? row.source : null}, ${row.edition}, ${trade}, ${vendorSlug || null}, ${domainMatch})
      returning id`;
    leadIds.push(inserted[0].id as string);
  }
  const leadId = leadIds[0];

  // Internal heads-up only (to our own inbox, never to the submitter).
  let alert: Record<string, unknown>;
  try {
    const claim = extra.claim as Record<string, unknown> | undefined;
    const rows = [
      ["Source", source],
      ["Lead", leadId],
      ["Email", email],
      ["Name", name || "(not given)"],
      ["Business", business || "(not given)"],
      ["Vendor", vendorSlug || "(none)"],
      ["Trade", trade || "(none)"],
      ["Status", status || "(none)"],
      ["Newsletter opt-in", newsletterOptIn ? "yes" : "no"],
      ["Editions", editions.length ? editions.join(" + ") : "(none)"],
      ...(leadIds.length > 1 ? [["Rows stored", leadIds.join(", ")]] : []),
      ["Price-alert opt-in", priceAlertOptIn ? "yes" : "no"],
      ...(claim ? [
        ["Work-email domain matches vendor", domainMatch ? "yes" : "no"],
        ["Earlier claims for this vendor", String(claim.prior_claims)],
        ["Competing claim (different email)", claim.competing_claim ? "yes" : "no"],
        ["Message", String(claim.message || "(none)")],
      ] : []),
    ];
    const sent = await sendEmail({
      to: "timothy@aiphonecompare.com",
      subject: `New ${source.replace(/_/g, " ")}${vendorSlug ? `: ${vendorSlug}` : ""}${status === "pending_review" ? " (pending review)" : ""}`,
      html: shell(`<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px;">${
        rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#6b6b66;">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")
      }</table><p>No email was sent to the person who submitted.</p>`),
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + "\n\nNo email was sent to the person who submitted.",
      tags: [{ name: "type", value: "internal" }, { name: "source", value: source }],
    });
    alert = { ...sent, at: new Date().toISOString() };
  } catch (err) {
    alert = { ok: false, error: cleanText(err instanceof Error ? err.message : String(err), 200), at: new Date().toISOString() };
  }
  await sql`update aiphonecompare.leads set payload = payload || ${sql.json({ internal_alert: alert } as any)} where id = any(${leadIds}::uuid[])`;

  return json({ ok: true, status }, 200, headers);
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const headers = cors(origin);
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, headers);
  if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ ok: false, error: "origin" }, 403, headers);

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 8000) return json({ ok: false, error: "too_large" }, 413, headers);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "bad_json" }, 400, headers);
  }

  // Honeypot: bots fill every field. Pretend success, store nothing.
  if (cleanText(body.company_website, 200) !== "") return json({ ok: true }, 200, headers);

  if (cleanText(body.source, 40) === "audit") return handleAudit(body, req, headers);

  const newSource = resolveNewSource(body);
  if (NEW_SOURCES.has(newSource)) return handleNewSource(newSource, body, req, headers);

  const email = cleanText(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "email" }, 400, headers);
  const name = cleanText(body.name, 60);
  const business = cleanText(body.business, 120);
  const industry = INDUSTRIES.has(String(body.industry)) ? String(body.industry) : "all";
  const source = cleanText(body.source, 40) || "overpaying";
  const monthlyCost = num(body.monthly_cost, 0, 100000);
  const monthlyCalls = num(body.monthly_calls, 0, 100000);
  const callMinutes = num(body.call_minutes, 0, 240);

  let resultsUrl = `${SITE}/overpaying/`;
  try {
    const u = new URL(String(body.results_url ?? ""));
    if (u.origin === SITE && u.pathname.startsWith("/overpaying/")) resultsUrl = u.toString();
  } catch { /* fall back to the plain page */ }

  const matches = (Array.isArray(body.matches) ? body.matches : [])
    .slice(0, 5)
    .map((m: Record<string, unknown>) => ({
      vendor: cleanText(m?.vendor, 60),
      plan: cleanText(m?.plan, 60),
      monthly: num(m?.monthly, 0, 1000000),
    }))
    .filter((m) => m.vendor && m.monthly != null);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ipHash = (await sha256(`apc:${ip}`)).slice(0, 32);
  const emailHash = (await sha256(`apc:${email}`)).slice(0, 32);
  if (await rateLimited([
    [`ip:${ipHash}`, 5, "1 hour"],
    [`email:${emailHash}`, 3, "1 day"],
    ["global", 300, "1 day"],
  ])) {
    return json({ ok: false, error: "rate_limited" }, 429, headers);
  }

  const payload = {
    monthly_cost: monthlyCost,
    monthly_calls: monthlyCalls,
    call_minutes: callMinutes,
    results_url: resultsUrl,
    matches,
    user_agent: cleanText(req.headers.get("user-agent"), 200),
    welcome_email: null,
  };

  const inserted = await sql`
    insert into aiphonecompare.leads (email, name, business, industry, source, stage, payload)
    values (${email}, ${name || null}, ${business || null}, ${industry}, ${source}, 'lead', ${sql.json(payload)})
    returning id`;
  const leadId = inserted[0].id as string;

  // Welcome email, sent in code right after the insert.
  const hi = name ? `Hi ${esc(name)},` : "Hi there,";
  const industryLabel = INDUSTRIES.get(industry)!;
  const cheaper = monthlyCost != null ? matches.filter((m) => (m.monthly as number) < monthlyCost) : [];
  const lines: string[] = [];
  if (monthlyCost != null) {
    lines.push(`You told us you pay about <strong>${usd(monthlyCost)}/month</strong>` +
      (monthlyCalls != null ? ` for roughly ${monthlyCalls.toLocaleString("en-US")} calls` : "") +
      (callMinutes != null ? ` at about ${callMinutes} min each` : "") + ` (${esc(industryLabel)}).`);
  }
  const rows = matches.map((m) =>
    `<tr><td style="padding:8px 0;border-top:1px solid #eeeeea;">${esc(m.vendor)}${m.plan ? ` · ${esc(m.plan)}` : ""}</td><td style="padding:8px 0;border-top:1px solid #eeeeea;text-align:right;white-space:nowrap;">${usd(m.monthly as number)}/mo est.</td></tr>`
  ).join("");
  const table = rows
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0;font-size:14px;">${rows}</table>`
    : "";
  const summary = monthlyCost == null
    ? ""
    : cheaper.length
    ? `<p>Good news: ${cheaper.length} of the verified plans we matched come in under what you pay now, based on published prices.</p>`
    : `<p>Good news: your current price already holds up well against the verified plans we matched.</p>`;

  const html = shell(`
<p>${hi}</p>
<p>Thanks for running the free AI receptionist price check. Your full results are saved here, so you can come back any time:</p>
${button(resultsUrl, "See your full results")}
${lines.map((l) => `<p>${l}</p>`).join("")}
${summary}
${table}
<p style="font-size:13px;color:#6b6b66;">Estimates use each vendor's published pricing page. Every price on the results page links to its source and the date we checked it.</p>
<p>If you'd like a second pair of eyes on which plan fits your calls best, just reply to this email. I read every reply.</p>
<p>Timothy<br><span style="color:#6b6b66;">aiphonecompare.com</span></p>`);
  const text = [
    name ? `Hi ${name},` : "Hi there,",
    "",
    "Thanks for running the free AI receptionist price check. Your full results are saved here:",
    resultsUrl,
    "",
    ...matches.map((m) => `- ${m.vendor}${m.plan ? ` · ${m.plan}` : ""}: ${usd(m.monthly as number)}/mo est.`),
    "",
    "Estimates use each vendor's published pricing page. Every price on the results page links to its source.",
    "",
    "If you'd like a second pair of eyes on which plan fits your calls best, just reply. I read every reply.",
    "",
    "Timothy",
    "aiphonecompare.com",
  ].join("\n");

  const isStories = source === "stories";
  const storiesHtml = shell(`
<p>${hi}</p>
<p>You're on the list for <strong>${esc(industryLabel)}</strong>. When we add a sourced customer story or log a vendor price change for that industry, we'll send you a short note.</p>
<p>Every story and price on the site links to its source, so you can always check the details yourself.</p>
${button(`${SITE}/stories/`, "Read the latest stories")}
<p>While you're here, the free price check shows what your calls would cost on every plan with published pricing:</p>
<p><a href="${SITE}/overpaying/" style="color:#1f5f4a;">aiphonecompare.com/overpaying</a></p>
<p>To leave the list, just reply to any email.</p>
<p>Timothy<br><span style="color:#6b6b66;">aiphonecompare.com</span></p>`);
  const storiesText = `${name ? `Hi ${name},` : "Hi there,"}\n\nYou're on the list for ${industryLabel}. When we add a sourced customer story or log a vendor price change for that industry, we'll send you a short note.\n\nLatest stories: ${SITE}/stories/\nFree price check: ${SITE}/overpaying/\n\nTo leave the list, just reply to any email.\n\nTimothy\naiphonecompare.com`;
  const sent = await sendEmail({
    to: email,
    subject: isStories ? `You're on the ${industryLabel} stories list` : "Your AI receptionist price check results",
    html: isStories ? storiesHtml : html,
    text: isStories ? storiesText : text,
    tags: [{ name: "type", value: "welcome" }, { name: "source", value: source.replace(/[^a-zA-Z0-9_-]/g, "") || "overpaying" }],
  });
  await sql`update aiphonecompare.leads set payload = payload || ${sql.json({ welcome_email: { ...sent, at: new Date().toISOString() } })} where id = ${leadId}`;

  // Internal heads-up to our own inbox (not to the lead).
  await sendEmail({
    to: "timothy@aiphonecompare.com",
    subject: `New lead (${source}): ${industryLabel}${monthlyCost != null ? `, ${usd(monthlyCost)}/mo` : ""}`,
    html: shell(`<p>New lead ${esc(leadId)} from <strong>${esc(source)}</strong>.</p><p>${esc(email)}${name ? ` · ${esc(name)}` : ""}${business ? ` · ${esc(business)}` : ""}</p><p>Welcome email: ${sent.ok ? "sent" : "FAILED " + esc(sent.error)}</p><p><a href="${esc(resultsUrl)}">Their results</a></p>`),
    text: `New lead ${leadId} from ${source}: ${email}. Welcome email ${sent.ok ? "sent" : "FAILED"}. ${resultsUrl}`,
    tags: [{ name: "type", value: "internal" }],
  }).catch(() => null);

  return json({ ok: true, welcome: sent.ok }, 200, headers);
});
