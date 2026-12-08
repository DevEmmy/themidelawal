# The Mide Lawal & Co. website

Next.js 15 (App Router) site, deployed to **Cloudflare Workers** with the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare).

## Local development

```bash
npm install
npm run dev        # Next dev server on http://localhost:3000
npm run preview    # build the Worker and run it locally in the Workers runtime (http://localhost:8787)
```

`npm run preview` is the closest thing to production; use it to check anything Cloudflare-specific (image resizing, redirects, headers).

## Deployment

Cloudflare deploys the site itself: the repo is connected through **Workers Builds** (Cloudflare dashboard → Workers & Pages → themidelawal → Settings → Builds), which builds and deploys every push to `main`.

| Setting | Value |
| --- | --- |
| Project name | `themidelawal` (must match `name` in `wrangler.jsonc`) |
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |

GitHub Actions ([.github/workflows/build.yml](.github/workflows/build.yml)) only builds, on pull requests and pushes to `main`, to catch a broken build early. It needs no secrets.

To deploy by hand instead: `npx wrangler login`, then `npm run deploy`.

## How it fits together

- `wrangler.jsonc`: Worker name (`themidelawal`), static assets, and the `IMAGES` binding that resizes `next/image` requests through Cloudflare Images (free monthly quota, paid beyond it).
- `open-next.config.ts`: every page is prerendered, so it uses the read-only static-assets cache. If you add ISR or `revalidate`, switch to the R2 incremental cache.
- `next.config.mjs`: the `/about` → `/#founder` redirect and the allowed image `qualities`. Any new `quality` value passed to `<Image>` must be added there, or the image request returns 400.
- `public/_headers`: long-lived caching for hashed `/_next/static/*` files.
- The custom domain is attached in the Cloudflare dashboard (Workers & Pages → themidelawal → Settings → Domains & Routes).
