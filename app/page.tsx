import { HeroSection } from "@/components/home/hero-section"
import { LeadershipMessage } from "@/components/home/leadership-message"
import { ClubPresidentMessage } from "@/components/home/club-president-message"
import { CommitteePreview } from "@/components/home/committee-preview"
import { UpcomingEvents } from "@/components/home/upcoming-events"
import { News } from "@/components/home/news"
import { PastEvents } from "@/components/home/past-events"
import StudentLifeHighlights from "@/components/home/student-life-highlights"
import FAQSection from "@/components/home/faq-section"
import { OptimizedAnimatedSection } from "@/components/ui/optimized-animated-section"
import { SocialFollow } from "@/components/home/social-follow"

import Announcements from "@/components/home/announcements"
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { Metadata } from 'next'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Programming and AI Club - UAP EEE Department',
  description: 'Welcome to the Programming and AI Club at UAP EEE Department. Join us to learn programming, artificial intelligence, participate in tech events, competitions, and build innovative projects with like-minded students.',
  keywords: 'Programming and AI Club UAP EEE, UAP EEE Programming Club, UAP AI Club, Programming & AI Society UAP, EEE Department Programming Club UAP, AI and Programming Society UAP, University of Asia Pacific AI Club, UAP EEE Student Club, How to join Programming and AI Club UAP EEE, Best AI and programming club for UAP EEE students, Student clubs for programming and AI at UAP, UAP EEE programming competitions and AI workshops, Events by Programming and AI Club UAP, Coding club UAP, AI projects UAP students, Programming tutorials UAP EEE, Student tech community UAP, Machine learning club UAP, Programming and AI club Dhaka, AI student club Bangladesh, UAP student programming club Dhaka, Programming & AI Club UAP, UAP EEE tech club, PAI Club UAP, UAP EEE, electrical engineering home, electronic engineering Bangladesh, engineering education, UAP department, electrical engineering programs',
  url: 'https://uapeeepaic.com',
  image: '/og-image.svg'
})

export default function Homepage() {
  return (
    <div className="bg-white">
      {/* Hero Section - First impression and main visual */}
      <HeroSection />
      
      {/* Press Releases - Latest updates and announcements (highest priority) */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.05}>
        <Announcements />
      </OptimizedAnimatedSection>
      
      {/* Leadership Messages - Authority and credibility */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.1}>
        <LeadershipMessage />
      </OptimizedAnimatedSection>
      <OptimizedAnimatedSection animation="fadeIn" delay={0.1}>
        <ClubPresidentMessage />
      </OptimizedAnimatedSection>
      
      {/* Upcoming Events - Actionable content for engagement */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.05}>
        <UpcomingEvents />
      </OptimizedAnimatedSection>
      
      {/* News - Recent developments and achievements */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.05}>
        <News />
      </OptimizedAnimatedSection>
      
      {/* Committee Preview - Organizational structure */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.05}>
        <CommitteePreview />
      </OptimizedAnimatedSection>
      
      {/* Past Events - Historical achievements and success stories */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.05}>
        <PastEvents />
      </OptimizedAnimatedSection>
      
      {/* Student Life Highlights - Experience and community */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.05}>
        <StudentLifeHighlights />
      </OptimizedAnimatedSection>
      
      {/* FAQ Section - Support and information */}
      <OptimizedAnimatedSection animation="fadeIn" delay={0.05}>
        <FAQSection />
      </OptimizedAnimatedSection>
      
      {/* Social Follow - Community engagement (footer area) */}
      <SocialFollow />
    </div>
  )
}