import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['framer-motion'],
  reactStrictMode: true,

  async redirects() {
    return [
      // Old domain -> new domain (keeps SEO when propfirms-hub.com still points at this deployment)
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(www\\.)?propfirms-hub\\.com' }],
        destination: 'https://profirmshub.com/:path*',
        permanent: true,
      },
      // Removed firms -> coupons page (keeps any SEO value / old links working)
      {
        source: '/dnafunded',
        destination: '/en/coupons',
        permanent: true,
      },
      {
        source: '/:lang(en|ro|es|it)/prop-firm/:slug(dnafunded|spiceprop|qtfunded|fundedelite|legacy-funded-futures|myfundedperps|nexgen-protrader-funding)',
        destination: '/:lang/coupons',
        permanent: true,
      },
      // Old USA blog post -> verified US traders page (one page for this search intent)
      {
        source: '/:lang(en|ro|es|it)/blog/best-prop-firms-usa',
        destination: '/en/prop-firms-that-accept-us-traders',
        permanent: true,
      },
      {
        source: '/blog/best-prop-firms-usa',
        destination: '/en/prop-firms-that-accept-us-traders',
        permanent: true,
      },
      // Old English-only landing pages (outdated offers) -> the review pages fed by lib/firms-data.ts
      {
        source: '/dominion-funding',
        destination: '/en/prop-firm/dominion-funding',
        permanent: true,
      },
      {
        source: '/funderprofutures',
        destination: '/en/prop-firm/funderpro-futures',
        permanent: true,
      },
      // Redirect /blog to /en/blog
      {
        source: '/blog',
        destination: '/en/blog',
        permanent: true,
      },
      // Redirect /blog/:slug to /en/blog/:slug
      {
        source: '/blog/:slug',
        destination: '/en/blog/:slug',
        permanent: true,
      },
      // Redirect /coupons to /en/coupons
      {
        source: '/coupons',
        destination: '/en/coupons',
        permanent: true,
      },
      // Redirect /how-to-get-funded-guide to /en/how-to-get-funded-guide
      {
        source: '/how-to-get-funded-guide',
        destination: '/en/how-to-get-funded-guide',
        permanent: true,
      },
      // Redirect legal pages to /en/ prefixed versions
      {
        source: '/privacy-policy',
        destination: '/en/privacy-policy',
        permanent: true,
      },
      {
        source: '/terms-of-service',
        destination: '/en/terms-of-service',
        permanent: true,
      },
      {
        source: '/cookie-policy',
        destination: '/en/cookie-policy',
        permanent: true,
      },
      {
        source: '/affiliate-disclosure',
        destination: '/en/affiliate-disclosure',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/en/contact',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/en/about',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
