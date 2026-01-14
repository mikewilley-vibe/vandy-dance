import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import StickyMobileNav from "@/components/StickyMobileNav"
import StickyFloatingCTA from "@/components/StickyFloatingCTA"
import NewsletterSignup from "@/components/NewsletterSignup"

export const metadata: Metadata = {
  title: "Vandy Dance Company | Dance Classes in Greenwood, IN",
  description: "Professional dance classes for all ages. Ballet, Jazz, Hip Hop, Contemporary. Free trial class available!",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Local Business Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Vandy Dance Company",
            "image": "https://vandy-dance.vercel.app/hero.jpg",
            "description": "Professional dance studio offering classes for all ages",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "249 N Madison Ave, Ste B",
              "addressLocality": "Greenwood",
              "addressRegion": "IN",
              "postalCode": "46142",
              "addressCountry": "US"
            },
            "telephone": "+13176812424",
            "email": "taylor@vandydancecompany.com",
            "url": "https://vandy-dance.vercel.app",
            "priceRange": "$$",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "16:00",
                "closes": "20:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "10:00",
                "closes": "14:00"
              }
            ]
          })}
        </script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
      </head>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <StickyFloatingCTA />
        <StickyMobileNav />
        <NewsletterSignup />
        <Footer />
      </body>
    </html>
  )
}
