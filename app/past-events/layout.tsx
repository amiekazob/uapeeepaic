import { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Past Events',
  description: 'Explore past events, workshops, competitions, and activities organized by the Programming and AI Club at UAP EEE Department.',
  keywords: 'Programming and AI Club UAP EEE, UAP EEE Programming Club, UAP AI Club, Programming & AI Society UAP, EEE Department Programming Club UAP, AI and Programming Society UAP, University of Asia Pacific AI Club, UAP EEE Student Club, Events by Programming and AI Club UAP, UAP EEE programming competitions and AI workshops, Coding club UAP, AI projects UAP students, Programming tutorials UAP EEE, Student tech community UAP, Machine learning club UAP, Programming and AI club Dhaka, AI student club Bangladesh, UAP student programming club Dhaka, Programming & AI Club UAP, UAP EEE tech club, PAI Club UAP, past events, previous workshops, tech event history, programming competitions',
  url: 'https://uapeeepaic.com/past-events',
  image: '/images/past-events-banner.jpg'
})

export default function PastEventsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}