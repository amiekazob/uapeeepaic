import { Metadata } from 'next'

interface SEOMetadataProps {
  title: string
  description: string
  keywords?: string
  url?: string
  image?: string
}

export function generateMetadata({
  title,
  description,
  keywords,
  url,
  image
}: SEOMetadataProps): Metadata {
  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url,
      images: image ? [{ 
        url: image,
        width: 1200,
        height: 630,
        alt: title
      }] : undefined,
      type: 'article',
      siteName: 'UAP EEE Department',
      locale: 'en_US',
      publishedTime: new Date().toISOString(),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
      creator: '@uapeee',
      site: '@uapeee'
    },
    alternates: {
      canonical: url
    }
  }
}

interface BreadcrumbItem {
  name: string
  url: string
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  }
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Programming and AI Club - Department of Electrical and Electronic Engineering - University of Asia Pacific',
    alternateName: 'UAP EEE Programming and AI Club',
    url: 'https://uapeeepaic.com',
    logo: 'https://uapeeepaic.com/images/logo.png',
    description: 'Student club focused on programming, artificial intelligence, and technology at the Department of Electrical and Electronic Engineering, University of Asia Pacific',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House # 73, Road # 5A',
      addressLocality: 'Dhanmondi',
      addressRegion: 'Dhaka',
      postalCode: '1205',
      addressCountry: 'BD'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+880-2-9664091',
      contactType: 'customer service'
    },
    sameAs: [
      'https://www.facebook.com/uapeee',
      'https://www.linkedin.com/school/university-of-asia-pacific',
      'https://twitter.com/uapeee'
    ],
    foundingDate: '2023',
    numberOfEmployees: '10-50',
    areaServed: 'Bangladesh',
    knowsAbout: [
      'Programming',
      'Artificial Intelligence',
      'Machine Learning',
      'Web Development',
      'Mobile App Development',
      'Competitive Programming',
      'Software Engineering'
    ]
  }
}

interface ArticleSchemaProps {
  title: string
  description: string
  author: string
  datePublished: string
  dateModified?: string
  image?: string
  url: string
}

export function generateArticleSchema({
  title,
  description,
  author,
  datePublished,
  dateModified,
  image,
  url
}: ArticleSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    author: {
      '@type': 'Person',
      name: author
    },
    publisher: {
      '@type': 'Organization',
      name: 'UAP EEE Department',
      logo: {
        '@type': 'ImageObject',
        url: 'https://uap-eee.edu.bd/logo.png'
      }
    },
    datePublished,
    dateModified: dateModified || datePublished,
    image: image ? {
      '@type': 'ImageObject',
      url: image
    } : undefined,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    }
  }
}

interface PersonSchemaProps {
  name: string
  jobTitle: string
  description: string
  email: string
  image?: string
  url: string
  affiliation: string
}

export function generatePersonSchema({
  name,
  jobTitle,
  description,
  email,
  image,
  url,
  affiliation
}: PersonSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    description,
    email,
    image,
    url,
    affiliation: {
      '@type': 'Organization',
      name: affiliation
    },
    worksFor: {
      '@type': 'Organization',
      name: 'University of Asia Pacific',
      department: 'Department of Electrical and Electronic Engineering'
    }
  }
}

interface FAQSchemaProps {
  questions: Array<{
    question: string
    answer: string
  }>
}

export function generateFAQSchema({ questions }: FAQSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer
      }
    }))
  }
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'UAP EEE Department',
    url: 'https://uap-eee.edu.bd',
    description: 'Department of Electrical and Electronic Engineering at University of Asia Pacific - Excellence in education and academics',
    publisher: {
      '@type': 'Organization',
      name: 'University of Asia Pacific'
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://uap-eee.edu.bd/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  }
}