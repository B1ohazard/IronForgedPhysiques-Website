# Iron Forged Physiques

A Next.js website for physique coaching, deployed to Cloudflare Workers with OpenNext. The coaching application is delivered by Resend.

## Run locally

Use a supported Node.js LTS release (Node 22 or 24) and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Add a `RESEND_API_KEY` with permission for the verified sending domain to `.env.local` when testing live email delivery. A successful submission with a live key emails the coaching inboxes.

## Cloudflare

```sh
npm run lint
npm run build
npm run preview
```

For local Wrangler email testing, put `RESEND_API_KEY` in `.dev.vars`. For production, configure it as a Worker secret. The configured sender is `applications@send.ironforgedphysiques.com`, which must be on a verified Resend domain. Deploy with `npm run deploy` when ready.

The Worker rate-limits valid submissions by IP. Application details are only included in the email to the coaching team.
