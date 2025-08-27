import { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Join Our Club',
  description: 'Join the Programming and AI Club at UAP EEE Department. Discover opportunities for learning, networking, and growth in programming, AI, and technology.',
  keywords: 'Programming and AI Club UAP EEE, UAP EEE Programming Club, UAP AI Club, Programming & AI Society UAP, EEE Department Programming Club UAP, AI and Programming Society UAP, University of Asia Pacific AI Club, UAP EEE Student Club, How to join Programming and AI Club UAP EEE, Best AI and programming club for UAP EEE students, Student clubs for programming and AI at UAP, UAP EEE programming competitions and AI workshops, Events by Programming and AI Club UAP, Coding club UAP, AI projects UAP students, Programming tutorials UAP EEE, Student tech community UAP, Machine learning club UAP, Programming and AI club Dhaka, AI student club Bangladesh, UAP student programming club Dhaka, Programming & AI Club UAP, UAP EEE tech club, PAI Club UAP, join club, membership, student organization',
  url: 'https://uapeeepaic.com/join-our-club',
  image: '/images/join-club-banner.jpg'
})

export default function JoinOurClubLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}