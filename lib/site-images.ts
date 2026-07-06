/**
 * Single source of truth for site imagery.
 *
 * Hero, learn articles, and the gallery (lib/portfolio.ts) use Nick's real
 * install/reef photos under Public/Images/portfolio/. The shop keeps its
 * species-specific photos and the brand cards keep manufacturer product shots
 * under Public/Images/demo/ — those are legitimate product imagery with no
 * portfolio equivalent. The mandarin dragonet photo intentionally appears in
 * both the shop product and the learn article about that species (because it
 * IS that species).
 */

const DEMO = '/Images/demo'
const PORTFOLIO = '/Images/portfolio'

// TODO(portfolio): 3 photos from the shoot brief were never exported into
// "Photo Album/" and are still missing from public/Images/portfolio/:
//   - install-living-room-white-cabinet.jpg  → the designated homepage hero;
//     when it lands, point `hero` below at it (one-line change)
//   - install-acrylic-schooling-fish.jpg     → secondary hero / "Our Work" banner
//   - coral-closeup-branded.jpg              → branded coral macro (gallery/about)

export const siteImages = {
  // ── Homepage hero ───────────────────────────────────────────────────────────
  // Stand-in until install-living-room-white-cabinet.jpg is exported (see TODO).
  hero: `${PORTFOLIO}/install-bar-reef-barstools.jpg`,

  // ── Blog / Learn articles ───────────────────────────────────────────────────
  learn: {
    'cycle-saltwater-tank': `${PORTFOLIO}/install-red-sea-pendant-lights.jpg`,
    'beginner-corals': `${PORTFOLIO}/coral-closeup-blastomussa-orange.jpg`,
    'water-parameters-guide': `${PORTFOLIO}/reef-mixed-acropora-colorful.jpg`,
    'mandarin-dragonet-care': `${DEMO}/mandarin-dragonet.jpg`,
    'reef-tank-problems': `${PORTFOLIO}/install-colorful-reef-fish.jpg`,
    'best-reef-led-2024': `${PORTFOLIO}/install-green-orange-reef-blue.jpg`,
  },

  // ── Shop products (species-specific photos) ────────────────────────────────
  shop: {
    'acropora-millepora-green-tip': `${DEMO}/acropora.jpg`,
    'mandarin-dragonet': `${DEMO}/mandarin-dragonet.jpg`,
    'hammer-coral-gold': `${DEMO}/hammer-coral.jpg`,
    'peppermint-shrimp-3pack': `${DEMO}/peppermint-shrimp.jpg`,
    'orange-storm-clownfish-pair': `${DEMO}/clownfish-pair.jpg`,
    'duncan-coral-10head': `${DEMO}/duncan-coral.jpg`,
    'tuxedo-urchin': `${DEMO}/tuxedo-urchin.jpg`,
    'ai-prime-16hd': `${DEMO}/reef-tank-corals.jpg`,
    'blastomussa-rainbow': `${DEMO}/blastomussa.jpg`,
    'tailspot-blenny': `${DEMO}/tailspot-blenny.jpg`,
    'hammer-coral-branching-purple': `${DEMO}/hammer-coral.jpg`,
    'bta-red': `${DEMO}/bubble-tip-anemone.jpg`,
  },

  // ── Brand partner cards ─────────────────────────────────────────────────────
  // Real manufacturer product photos, downloaded locally from official CDNs
  // (BRS, EcoTech, CoralVue — all dealer-legitimate sources).
  brands: {
    'red-sea': `${DEMO}/brands/red-sea.webp`,             // REEFER MAX 200 G2
    'ecotech-marine': `${DEMO}/brands/ecotech-marine.webp`, // Radion G6 Blue Pro
    'neptune-systems': `${DEMO}/brands/neptune-systems.webp`, // Apex + Energy Bar 2
    'octo': `${DEMO}/brands/octo.webp`,                   // Classic 150-INT skimmer
    'abyzz': `${DEMO}/brands/abyzz.webp`,                 // A100 pump + controller
    'innovative-marine': `${DEMO}/brands/innovative-marine.webp`, // NUVO Peninsula Pro
  },
} as const

export type LearnSlug = keyof typeof siteImages.learn
export type ShopSlug = keyof typeof siteImages.shop
export type BrandSlug = keyof typeof siteImages.brands
