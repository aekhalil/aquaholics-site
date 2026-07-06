/**
 * Real portfolio projects — Nick's installs and reef shots under
 * Public/Images/portfolio/. Used as the gallery content until (and alongside)
 * projects entered in Sanity. The first 6 entries are what the homepage
 * "Our Work" strip shows, so keep the strongest shots up top.
 *
 * Alt text is written for SEO: descriptive, and always credits
 * "Aquaholic Aquarium Services" (brand is singular Aquaholic + plural Services).
 */

const PORTFOLIO = '/Images/portfolio'

// alt and coverImage are optional because Sanity gallery projects (which share
// this shape at the render sites) may not provide them.
export type PortfolioProject = {
  _id: string
  title: string
  slug: { current: string }
  category: 'saltwater' | 'freshwater' | 'commercial' | string
  location: string
  tankSize?: string
  alt?: string
  coverImage?: { asset: { url: string; metadata?: { lqip?: string } } }
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    _id: 'restaurant-bamboo-lionfish',
    title: 'Restaurant Wall Aquarium with Lionfish',
    slug: { current: 'restaurant-bamboo-lionfish' },
    category: 'commercial',
    location: 'Palm Beach County',
    alt: 'Custom saltwater aquarium built into a restaurant wall with bamboo and a lionfish, installed by Aquaholic Aquarium Services in Palm Beach County',
    coverImage: { asset: { url: `${PORTFOLIO}/install-restaurant-bamboo-lionfish.jpg` } },
  },
  {
    _id: 'office-red-sea-reef',
    title: 'Law Office Red Sea Reef',
    slug: { current: 'office-red-sea-reef' },
    category: 'commercial',
    location: 'Palm Beach County',
    alt: 'Large Red Sea reef aquarium with corals and fish in a professional law office, installed and maintained by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/install-office-red-sea-reef.jpg` } },
  },
  {
    _id: 'colorful-reef-fish',
    title: 'Established Mixed Reef',
    slug: { current: 'established-mixed-reef' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Established mixed reef aquarium with dense coral growth and colorful saltwater fish, built by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/install-colorful-reef-fish.jpg` } },
  },
  {
    _id: 'cube-modern-living-room',
    title: 'Modern Living Room Cube Tank',
    slug: { current: 'cube-modern-living-room' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Cube reef aquarium with pendant lighting in a modern open-plan living room, custom installation by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/install-cube-modern-living-room.jpg` } },
  },
  {
    _id: 'green-orange-reef-blue',
    title: 'Vibrant Reef Under Blue LEDs',
    slug: { current: 'vibrant-reef-blue-leds' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Vibrant green and orange coral reef aquarium under blue LED lighting, designed by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/install-green-orange-reef-blue.jpg` } },
  },
  {
    _id: 'commercial-fish-column',
    title: 'Commercial Column Display Tank',
    slug: { current: 'commercial-fish-column' },
    category: 'commercial',
    location: 'Palm Beach County',
    alt: 'Tall commercial display aquarium with column rockwork and colorful fish in a restaurant, installed by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/install-commercial-fish-column.jpg` } },
  },
  {
    _id: 'bar-reef-barstools',
    title: 'Home Bar Reef Aquarium',
    slug: { current: 'home-bar-reef' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Custom reef aquarium built into a home bar with barstool seating, installed by Aquaholic Aquarium Services in Palm Beach County',
    coverImage: { asset: { url: `${PORTFOLIO}/install-bar-reef-barstools.jpg` } },
  },
  {
    _id: 'oak-cabinet-classic',
    title: 'Classic Oak Cabinet Aquarium',
    slug: { current: 'oak-cabinet-classic' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Large classic saltwater aquarium on a traditional oak cabinet stand, installed by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/install-oak-cabinet-classic.jpg` } },
  },
  {
    _id: 'red-sea-pendant-lights',
    title: 'New Red Sea Reef Install',
    slug: { current: 'red-sea-pendant-lights' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Newly installed Red Sea reef aquarium with white cabinet and three black pendant lights, set up by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/install-red-sea-pendant-lights.jpg` } },
  },
  {
    _id: 'reef-cube-nano',
    title: 'Colorful Nano Cube Reef',
    slug: { current: 'nano-cube-reef' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Colorful nano cube reef aquarium packed with coral, aquascaped by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/reef-cube-nano-colorful.jpg` } },
  },
  {
    _id: 'reef-mixed-acropora',
    title: 'Mixed Acropora Reef',
    slug: { current: 'mixed-acropora-reef' },
    category: 'saltwater',
    location: 'Palm Beach County',
    alt: 'Mixed reef aquarium with acropora, mushrooms, and diverse corals, grown and maintained by Aquaholic Aquarium Services',
    coverImage: { asset: { url: `${PORTFOLIO}/reef-mixed-acropora-colorful.jpg` } },
  },
  {
    _id: 'outdoor-koi-pond',
    title: 'Outdoor Koi Pond',
    slug: { current: 'outdoor-koi-pond' },
    category: 'freshwater',
    location: 'Palm Beach County',
    alt: 'Outdoor koi pond with natural stone surround and bench seating, built by Aquaholic Aquarium Services in South Florida',
    coverImage: { asset: { url: `${PORTFOLIO}/install-outdoor-koi-pond.jpg` } },
  },
]
