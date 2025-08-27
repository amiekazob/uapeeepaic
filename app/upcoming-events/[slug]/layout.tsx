import { Metadata } from 'next'
import { NextResponse } from 'next/server'

interface LayoutProps {
  children: React.ReactNode
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { slug } = params
  
  try {
    // Fetch the event data
    const response = await fetch(`https://uapeeepaic.com/api/upcoming-events`)
    if (!response.ok) {
      throw new Error('Failed to fetch event data')
    }
    
    const events = await response.json()
    const event = events.find((e: any) => e.id.toString() === slug)
    
    if (!event) {
      return {
        title: 'Event Not Found | Programming and AI Club UAP EEE',
        description: 'The requested event could not be found.'
      }
    }

    const dateObj = new Date(event.date)
    const formattedDate = dateObj.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })

    return {
      title: `${event.title} | Upcoming Events | Programming and AI Club UAP EEE`,
      description: event.description,
      keywords: [
        'Programming and AI Club UAP EEE',
        'UAP EEE Programming Club',
        'Upcoming Events',
        event.title,
        'University of Asia Pacific',
        'Electrical and Electronic Engineering',
        ...event.tags || []
      ],
      openGraph: {
        title: `${event.title} | Upcoming Events | Programming and AI Club UAP EEE`,
        description: event.description,
        type: 'article',
        publishedTime: new Date().toISOString(),
        url: `https://uapeeepaic.com/upcoming-events/${slug}`,
        images: [{
          url: event.image,
          width: 1200,
          height: 630,
          alt: event.title
        }],
        siteName: 'Programming and AI Club UAP EEE',
        locale: 'en_US'
      },
      twitter: {
        card: 'summary_large_image',
        title: `${event.title} | Upcoming Events | Programming and AI Club UAP EEE`,
        description: event.description,
        images: [event.image],
        creator: '@uapeee',
        site: '@uapeee'
      },
      alternates: {
        canonical: `https://uapeeepaic.com/upcoming-events/${slug}`
      }
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return {
      title: 'Upcoming Event | Programming and AI Club UAP EEE',
      description: 'View details about this upcoming event.'
    }
  }
}

export default function UpcomingEventLayout({ children }: LayoutProps) {
  return children
}