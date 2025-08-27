import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { PerformanceMonitor } from '@/components/ui/performance-monitor'
import { LoadingProvider } from '@/components/ui/loading-provider'
import { NavigationWrapper } from '@/components/ui/navigation-wrapper'
import Script from 'next/script'
import { generateOrganizationSchema } from '@/lib/seo'
import { generateWebsiteSchema } from '@/lib/structured-data'
import GoogleAnalytics from './google-analytics'

export const metadata: Metadata = {
  title: {
    default: 'Programming and AI Club - Department of Electrical and Electronic Engineering - University of Asia Pacific',
    template: '%s | Programming and AI Club UAP EEE'
  },
  description: 'Official website of the Programming and AI Club at UAP EEE Department. Join us to learn programming, artificial intelligence, and participate in tech events and competitions.',
  keywords: 'Programming and AI Club UAP EEE, UAP EEE Programming Club, UAP AI Club, Programming & AI Society UAP, EEE Department Programming Club UAP, AI and Programming Society UAP, University of Asia Pacific AI Club, UAP EEE Student Club, How to join Programming and AI Club UAP EEE, Best AI and programming club for UAP EEE students, Student clubs for programming and AI at UAP, UAP EEE programming competitions and AI workshops, Events by Programming and AI Club UAP, Coding club UAP, AI projects UAP students, Programming tutorials UAP EEE, Student tech community UAP, Machine learning club UAP, Programming and AI club Dhaka, AI student club Bangladesh, UAP student programming club Dhaka, Programming & AI Club UAP, UAP EEE tech club, PAI Club UAP, electrical engineering, electronic engineering, UAP, University of Asia Pacific, engineering education, Bangladesh, EEE department',
  authors: [{ name: 'Programming and AI Club UAP EEE' }],
  creator: 'Programming and AI Club UAP EEE',
  publisher: 'University of Asia Pacific',
  metadataBase: new URL('https://uapeeepaic.com'),
  alternates: {
    canonical: '/'
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://uapeeepaic.com',
    siteName: 'Programming and AI Club UAP EEE',
    title: 'Programming and AI Club - Department of Electrical and Electronic Engineering - University of Asia Pacific',
    description: 'Official website of the Programming and AI Club at UAP EEE Department. Join us to learn programming, artificial intelligence, and participate in tech events and competitions.',
    images: [
      {
        url: 'https://uapeeepaic.com/images/logo.png',
        width: 1200,
        height: 630,
        alt: 'UAP EEE Department'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Programming and AI Club - Department of Electrical and Electronic Engineering - University of Asia Pacific',
    description: 'Official website of the Programming and AI Club at UAP EEE Department. Join us to learn programming, artificial intelligence, and participate in tech events and competitions.',
    images: ['https://uapeeepaic.com/og-image.svg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: 'google-site-verification',
    yandex: 'yandex-verification',
    other: {
      'baidu': 'baidu-site-verification',
      'bing': 'msvalidate.01'
    }
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const organizationSchema = generateOrganizationSchema()
  const websiteSchema = generateWebsiteSchema()

  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema)
          }}
        />
        {/* Add your Google Analytics Measurement ID when you have one */}
        <GoogleAnalytics measurementId="G-XXXXXXXXXX" />
        <LoadingProvider>
          <NavigationWrapper>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </NavigationWrapper>
          <PerformanceMonitor />
        </LoadingProvider>
      </body>
    </html>
  )
}
