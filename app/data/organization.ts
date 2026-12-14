export const idOrganization = 'https://www.ivyho.me/#organization'

export const nameOrganization = '株式会社アイビーホーム'

export const telephoneDisplayOrganization = '089-907-6504'

export const telephoneHrefOrganization = 'tel:+81899076504'

export const dataOrganization = {
  '@context': 'https://schema.org',
  '@id': idOrganization,
  '@type': 'LocalBusiness',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'JP',
    addressLocality: '松山市',
    addressRegion: '愛媛県',
    postalCode: '790-0952',
    streetAddress: '朝生田町7丁目2-22 大興ビル201',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 33.821233,
    longitude: 132.764097,
  },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(nameOrganization)}&query_place_id=ChIJiRJ6rirvTzURgn6ikATj1AU`,
  logo: 'https://www.ivyho.me/images/website/ivy-home.svg',
  name: nameOrganization,
  sameAs: ['https://www.instagram.com/ivyhome2025/'],
  telephone: '+81-89-907-6504',
  url: 'https://www.ivyho.me',
} as const
