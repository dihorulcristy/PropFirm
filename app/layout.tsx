import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import GDPRBanner from "./components/GDPRBanner";
import EmailCapturePopup from "./components/EmailCapturePopup";
import AffiliateClickTracker from "./components/AffiliateClickTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "ProFirmsHub - Compare Top Prop Trading Firms 2026 | Exclusive Discounts",
  description: "Compare top prop firms 2026. Exclusive discounts, evaluation rules & pricing. FTMO, FunderPro, TradingCult & more. Find your perfect firm!",
  keywords: ["prop trading", "prop firms", "FTMO", "funded trading", "trading evaluation", "prop firm comparison", "FunderPro", "TradingCult", "forex prop firms", "futures prop firms"],
  authors: [{ name: "ProFirmsHub Team" }],
  creator: "ProFirmsHub",
  publisher: "ProFirmsHub",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://profirmshub.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en': 'https://profirmshub.com',
      'ro': 'https://profirmshub.com/ro',
      'es': 'https://profirmshub.com/es',
      'it': 'https://profirmshub.com/it',
      'x-default': 'https://profirmshub.com',
    },
  },
  openGraph: {
    title: 'ProFirmsHub - Compare Top Prop Trading Firms 2026',
    description: 'Compare the best prop trading firms with exclusive discount codes. FTMO, FunderPro, TradingCult & more. Find the perfect firm for your trading style.',
    url: 'https://profirmshub.com',
    siteName: 'ProFirmsHub',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ProFirmsHub - Compare Top Prop Trading Firms',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProFirmsHub - Compare Top Prop Trading Firms 2026',
    description: 'Compare the best prop trading firms with exclusive discount codes. Find the perfect firm for your trading style.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Consent Mode v2 defaults: must run before any Google tag */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              var __consent = null;
              try { __consent = localStorage.getItem('cookie-consent'); } catch (e) {}
              var __granted = __consent === 'accepted' ? 'granted' : 'denied';
              gtag('consent', 'default', {
                ad_storage: __granted,
                ad_user_data: __granted,
                ad_personalization: __granted,
                analytics_storage: __granted,
                wait_for_update: 500
              });
              gtag('set', 'ads_data_redaction', __granted === 'denied');
              gtag('set', 'url_passthrough', true);
            `,
          }}
        />
        {/* End Consent Mode */}

        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-M10QTFTVBQ"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-M10QTFTVBQ');
            `,
          }}
        />
        {/* End Google tag */}

        {/* Google Ads Tag */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-11042536372"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-11042536372');
            `,
          }}
        />
        {/* End Google Ads Tag */}

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P543DXDD');`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-slate-950 text-white`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P543DXDD"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <AffiliateClickTracker />
        {children}
      </body>
    </html>
  );
}
