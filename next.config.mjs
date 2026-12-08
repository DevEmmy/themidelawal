import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the tracing root to this folder (a stray lockfile higher up would otherwise be picked).
  outputFileTracingRoot: import.meta.dirname,
  images: {
    // WebP only: AVIF encoding is slower and looks softer at the default quality.
    // On Cloudflare, resizing is done by the IMAGES binding (see wrangler.jsonc).
    formats: ['image/webp'],
    // Every quality passed to <Image> must be listed here (FitImage defaults to 90).
    qualities: [75, 90],
  },
  // The About page was merged into the homepage; send old links/bookmarks to the founder section.
  async redirects() {
    return [
      { source: '/about', destination: '/#founder', permanent: true },
    ]
  },
}

export default nextConfig

// Makes Cloudflare bindings available to `next dev`.
initOpenNextCloudflareForDev()
