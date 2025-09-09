import type { Metadata } from "next";
import "./globals.css";
import SessionProvider from '@/components/auth/SessionProvider'
import { CartProvider } from '@/hooks/useCart'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: "Petopia - Your Trusted Pet Shop",
  description: "Discover the best products for your beloved pets. From food and toys to accessories and healthcare, we have everything your furry friends need.",
  keywords: "pet shop, pet store, dog food, cat toys, pet accessories, pet care, online pet store",
  authors: [{ name: "Petopia Team" }],
  openGraph: {
    title: "Petopia - Your Trusted Pet Shop",
    description: "Discover the best products for your beloved pets. From food and toys to accessories and healthcare, we have everything your furry friends need.",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Petopia",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Petopia - Your Trusted Pet Shop",
    description: "Discover the best products for your beloved pets. From food and toys to accessories and healthcare, we have everything your furry friends need.",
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
  verification: {
    google: 'your-google-site-verification',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarnings>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#eab308" />
      </head>
      <body className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 antialiased">
        <SessionProvider>
          <CartProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1 pt-16 md:pt-20">
                {children}
              </main>
              <Footer />
            </div>
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
