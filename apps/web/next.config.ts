import type { NextConfig } from 'next'

// GitHub Pages serves plain static files under /<repo>/, so the Pages build
// sets PAGES_BASE_PATH (e.g. "/const-ui", or "" for a custom domain) to switch
// on static export. Local dev and other builds leave it unset.
const pagesBasePath = process.env.PAGES_BASE_PATH

const nextConfig: NextConfig = {
  transpilePackages: ['@const-ui/react'],
  ...(pagesBasePath !== undefined && {
    output: 'export',
    basePath: pagesBasePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
}

export default nextConfig
