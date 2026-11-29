# Launch checklist

Things to finish before aaben.com goes live on this build.

## Leads (deferred, deal with later)

The form and `/api/lead` endpoint are wired to `@beckettsystems/leads`, but no emails are sent yet.

- [ ] Confirm the inbox leads go to (currently `quotes@aaben.com` in `src/data/leads.config.ts`).
- [ ] Set env vars in Vercel: `RESEND_API_KEY`, `LEADS_FROM`, `LEADS_BCC` (shared), plus `PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` (per client). See `.env.example`.
- [ ] Upload the Aaben logo to `https://www.beckettsystems.ca/email/clients/aaben.png` (used in lead emails).
- [ ] Optional: verify `notify.aaben.com` in Resend, set `LEADS_CONFIRM_API_KEY`, and uncomment `confirmation` in `leads.config.ts` to send customers a "We got your request" email.
- [ ] Test end to end with `LEADS_TO_OVERRIDE` on a Preview deploy, then remove it.
- [ ] Optional: add a framework-agnostic `./web` client export to beckett-leads and make `next`/`react` optional peers, so Astro sites don't need the `legacy-peer-deps` workaround in `.npmrc`. The package is currently installed from the v1.0.0 tarball because npm 11 refused the git URL.

## Content to confirm with the client

- [ ] Weekday closing time: 5:00 pm (most old pages) or 5:30 pm (old contact page)? Set in `src/data/site.ts`.
- [ ] Approve tightened copy (typos fixed, filler cut, facts unchanged).
- [ ] Replace scraped photos with higher-resolution originals where available.

## Map

- [ ] The service-area map uses OpenStreetMap's public tile server, which is fine for a low-traffic site but has a usage policy (https://operations.osmfoundation.org/policies/tiles/). If traffic grows, switch to a tile provider with a key (e.g. MapTiler or Stadia) in `src/components/ServiceAreaMap.astro`.
