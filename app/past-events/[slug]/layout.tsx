import { Metadata } from 'next'
import { PastEventsData } from '@/lib/past-events-data'

interface LayoutProps {
  children: React.ReactNode
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const event = PastEventsData.find(event => event.slug === params.slug)
  
  if (!event) {
    return {
      title: 'Past Event Not Found | EEE UAP',
      description: 'The requested past event could not be found.'
    }
  }

  return {
    title: `${event.title} | Past Events | EEE UAP`,
    description: event.description,
    keywords: [
      'EEE UAP',
      'Past Events',
      event.title,
      'University of Asia Pacific',
      'Electrical and Electronic Engineering',
      'Programming and AI Club UAP EEE',
      ...event.highlights || []
    ],
    openGraph: {
      title: `${event.title} | Past Events | EEE UAP`,
      description: event.description,
      type: 'article',
      publishedTime: event.date,
      url: `https://uapeeepaic.com/past-events/${params.slug}`,
      images: event.images.length > 0 ? [{
        url: event.images[0],
        width: 1200,
        height: 630,
        alt: event.title
      }] : [],
      siteName: 'Programming and AI Club UAP EEE',
      locale: 'en_US'
    },
    twitter: {
      card: 'summary_large_image',
      title: `${event.title} | Past Events | EEE UAP`,
      description: event.description,
      images: event.images.length > 0 ? [event.images[0]] : [],
      creator: '@uapeee',
      site: '@uapeee'
    },
    alternates: {
      canonical: `https://uapeeepaic.com/past-events/${params.slug}`
    }
  }
}

export default function PastEventLayout({ children }: LayoutProps) {
  return children
}