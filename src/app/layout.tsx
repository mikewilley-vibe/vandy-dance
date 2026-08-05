import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import StickyMobileNav from "@/components/StickyMobileNav"
import NewsletterSignup from "@/components/NewsletterSignup"

export const metadata: Metadata = {
  title: "Vandy Dance Company | Dance Classes in Greenwood, IN",
  description:
    "A warm neighborhood studio in Greenwood, IN. Ballet, jazz, hip hop, and more for all ages. Book a free trial class.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Figtree:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Vandy Dance Company",
            image: "https://vandy-dance.vercel.app/hero.jpg",
            description: "Neighborhood dance studio offering classes for all ages in Greenwood, IN",
            address: {
              "@type": "PostalAddress",
              streetAddress: "249 N Madison Ave, Ste B",
              addressLocality: "Greenwood",
              addressRegion: "IN",
              postalCode: "46142",
              addressCountry: "US",
            },
            telephone: "+13176812424",
            email: "taylor@vandydancecompany.com",
            url: "https://vandy-dance.vercel.app",
            priceRange: "$$",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "16:00",
                closes: "20:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Saturday",
                opens: "10:00",
                closes: "14:00",
              },
            ],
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
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <StickyMobileNav />
        <NewsletterSignup />
        <Footer />
      </body>
    </html>
  )
}
