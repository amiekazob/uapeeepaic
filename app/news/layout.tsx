import { Metadata } from 'next'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'News',
  description: 'Latest news, announcements, and updates from the Programming and AI Club at UAP EEE Department.',
  keywords: 'Programming and AI Club UAP EEE, UAP EEE Programming Club, UAP AI Club, Programming & AI Society UAP, EEE Department Programming Club UAP, AI and Programming Society UAP, University of Asia Pacific AI Club, UAP EEE Student Club, News from Programming and AI Club UAP, UAP EEE programming news, AI club updates, tech news UAP',
  url: 'https://uapeeepaic.com/news',
  image: '/images/news-banner.jpg'
})

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}