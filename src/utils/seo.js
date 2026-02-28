// SEO utility functions for dynamic meta tags
export const updateMetaTags = (title, description, image = null) => {
  document.title = `${title} | Shipping Baseball League`
  
  // Update or create meta tags
  const updateMetaTag = (name, content, attribute = 'name') => {
    let element = document.querySelector(`meta[${attribute}="${name}"]`)
    if (!element) {
      element = document.createElement('meta')
      element.setAttribute(attribute, name)
      document.head.appendChild(element)
    }
    element.setAttribute('content', content)
  }

  updateMetaTag('description', description)
  updateMetaTag('og:title', title, 'property')
  updateMetaTag('og:description', description, 'property')
  updateMetaTag('twitter:title', title)
  updateMetaTag('twitter:description', description)
  
  if (image) {
    updateMetaTag('og:image', image, 'property')
    updateMetaTag('twitter:image', image)
  }
}

export const generateStructuredData = (type, data) => {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type,
  }

  switch (type) {
    case 'SportsOrganization':
      return {
        ...baseSchema,
        name: 'Shipping Baseball League',
        description: 'Semi-pro baseball league where shipping companies compete port to port',
        url: 'https://shippingbaseball.com',
        logo: 'https://shippingbaseball.com/logo.png',
        sameAs: [
          // Add social media links here
        ],
      }
    case 'SportsEvent':
      return {
        ...baseSchema,
        name: data.name,
        startDate: data.startDate,
        location: {
          '@type': 'Place',
          name: data.location,
        },
        sport: 'Baseball',
      }
    case 'Person':
      return {
        ...baseSchema,
        name: data.name,
        jobTitle: data.position,
        memberOf: {
          '@type': 'SportsTeam',
          name: data.team,
        },
      }
    default:
      return baseSchema
  }
}
