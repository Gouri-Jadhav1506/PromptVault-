import type { Prompt } from './types';

export function generateJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'PromptVault AI Prompt Library',
    operatingSystem: 'All',
    applicationCategory: 'DeveloperApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1240'
    },
    description: 'The ultimate repository for high-performance ChatGPT, Gemini, Claude, Midjourney, Flux, and Stable Diffusion AI prompts.'
  };
}

export function generateSoftwareApplicationSchema() {
  return JSON.stringify(generateJsonLd());
}

export function generatePromptJsonLd(prompt: Prompt, siteUrl: string) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: prompt.title,
    description: prompt.description,
    author: {
      '@type': 'Person',
      name: prompt.author.name
    },
    datePublished: prompt.createdAt,
    dateModified: prompt.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/prompt/${prompt.slug || prompt.id}`
    },
    keywords: prompt.tags.join(', ')
  });
}
