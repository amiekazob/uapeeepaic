import { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Upcoming Events',
  description: 'Discover upcoming events, workshops, competitions, and activities organized by the Programming and AI Club at UAP EEE Department.',
  keywords: 'Programming and AI Club UAP EEE, UAP EEE Programming Club, UAP AI Club, Programming & AI Society UAP, EEE Department Programming Club UAP, AI and Programming Society UAP, University of Asia Pacific AI Club, UAP EEE Student Club, Events by Programming and AI Club UAP, UAP EEE programming competitions and AI workshops, Coding club UAP, AI projects UAP students, Programming tutorials UAP EEE, Student tech community UAP, Machine learning club UAP, Programming and AI club Dhaka, AI student club Bangladesh, UAP student programming club Dhaka, Programming & AI Club UAP, UAP EEE tech club, PAI Club UAP, upcoming events, workshops, tech events, programming competitions',
  url: 'https://uapeeepaic.com/upcoming-events',
  image: '/images/events-banner.jpg'
})

export default function UpcomingEventsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}