# DhanVriksha Financial Services LLP: Website

Website for DhanVriksha Financial Services LLP, Akola: mutual funds, insurance, loans and fixed deposits.

Built with React 19, Vite and TypeScript. It builds to a plain static site that can be hosted free on Cloudflare Pages, Netlify or Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
npm run lint
```

## Where to edit content

| What | File |
|---|---|
| Phone, email, address, WhatsApp number, office hours, registrations (ARN / IRDAI) | `src/data/site.ts` |
| Services: text, offerings, documents, disclaimers | `src/data/services.ts` |
| Home page sections | `src/pages/Home.tsx` |
| Colours, fonts, layout | `src/index.css` (tokens at the top) |
| Default page title, description, business details for Google | `index.html` |

Registrations and office hours appear on the site only once they are filled in. Only enter verified details.

## Pages

`/` home · `/about` · `/services` · `/services/:slug` (mutual-funds, insurance, loans, fixed-deposits) · `/calculators/:type` (sip, lumpsum, goal, emi, fd) · `/contact` · `/disclaimer` · `/privacy`

## Contact form

The form sends email through [Web3Forms](https://web3forms.com), which is free and needs no server.

1. Create an access key at web3forms.com with the business email address.
2. Set `VITE_WEB3FORMS_KEY` in the hosting dashboard (see `.env.example`).

Without a key, the form opens WhatsApp with the message already filled in.

## Test and live deployments (current setup)

The site runs on the Cloudflare Pages project `dhanvriksha`, deployed with Wrangler (`npx wrangler login` once per computer).

| | Link | Command |
|---|---|---|
| Test / review | https://staging.dhanvriksha.pages.dev (hidden from search engines) | `npm run deploy:staging` |
| Live | https://dhanvriksha.pages.dev, then the custom domain | `SITE_URL=https://yourdomain npm run deploy:prod` |

## Alternative: deploy from Git on Cloudflare Pages (free)

1. Go to Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git, then pick this repository.
2. Build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
3. Environment variables:
   - `VITE_WEB3FORMS_KEY` (form key)
   - `SITE_URL` (e.g. `https://www.yourdomain.in`, used for `sitemap.xml`)
   - `NODE_VERSION=22`
4. Deploy. Every push to `main` redeploys automatically.
5. Add your domain under Custom domains.

Page routes work automatically, because Cloudflare Pages serves `index.html` for every path when there is no `404.html`. Security and cache headers are set in `public/_headers`.

## Images

- Hero artwork (tree, growth bars, coin stacks), About frame and leaves, and the logo tree come from the client's reference design. "LLP" in the hero lettering is built from the design's own letters.
- About photo: [Insurance Agent Sitting Next to Smiling Clients](https://www.pexels.com/photo/insurance-agent-sitting-next-to-smiling-clients-8441861/) by Kampus Production on Pexels (free to use under the Pexels licence), placed inside the reference's gold frame.
- For the sharpest result on large screens, replace these with the original high-resolution artwork when available.
