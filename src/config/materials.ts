import { CircleDot, Layers, Sparkles, type LucideIcon } from 'lucide-react'

export type RoofingMaterial = {
  slug: string
  title: string
  eyebrow: string
  headline: string
  highlight: string
  intro: string
  whatItIs: string
  whereItMayFit: string
  reasonsToConsider: string[]
  considerations: string[]
  icon: LucideIcon
}

export const roofingMaterials: RoofingMaterial[] = [
  {
    slug: 'grp-fibreglass-roofing',
    title: 'GRP Fibreglass Roofing',
    eyebrow: 'FLAT ROOFING SYSTEMS / GRP',
    headline: 'A continuous finish.',
    highlight: 'GRP fibreglass.',
    intro: 'A seamless, fibreglass-reinforced roofing system for suitable flat roof projects.',
    whatItIs:
      'GRP (glass-reinforced polyester) combines resin and glass reinforcement over a prepared roof deck. Once cured, it forms a continuous roof surface.',
    whereItMayFit:
      'GRP may suit roofs where a continuous finish is preferred. The deck, roof details, drainage and installation conditions all affect whether it is appropriate.',
    reasonsToConsider: [
      'A continuous finish without large sheet overlaps',
      'Can be formed around roof details as part of the system',
      'A finish to consider for suitable garages, extensions and other flat roofs',
    ],
    considerations: [
      'The roof deck and existing covering need assessing first',
      'Preparation and detailing around edges and outlets are important',
      'Suitability depends on the roof and the specific system selected',
    ],
    icon: Sparkles,
  },
  {
    slug: 'felt-roofing',
    title: 'Felt Roofing',
    eyebrow: 'FLAT ROOFING SYSTEMS / BITUMEN FELT',
    headline: 'A traditional flat-roof option.',
    highlight: 'Bitumen felt.',
    intro: 'A familiar flat-roof covering that can be specified for garages, sheds, extensions and other projects.',
    whatItIs:
      'Bitumen felt is a waterproof roofing membrane applied in layers over a prepared roof deck. The system’s joints, edges and penetrations are sealed as part of the installation.',
    whereItMayFit:
      'Felt may be suitable for many small and medium flat roofs. The existing deck, roof shape, drainage, exposure and budget help determine the right build-up.',
    reasonsToConsider: [
      'A well-established covering for flat and low-slope roofs',
      'Different system build-ups can suit different project needs',
      'Often considered for garages, sheds and home extensions',
    ],
    considerations: [
      'Correct sealing and detailing at joints, edges and outlets matter',
      'The deck and any existing roof layers should be checked',
      'Maintenance needs and expected lifespan depend on the chosen system and conditions',
    ],
    icon: Layers,
  },
  {
    slug: 'epdm-rubber-roofing',
    title: 'EPDM Rubber Roofing',
    eyebrow: 'FLAT ROOFING SYSTEMS / EPDM',
    headline: 'Flexible membrane roofing.',
    highlight: 'EPDM rubber.',
    intro: 'A synthetic rubber membrane system that can be considered for suitable flat and low-slope roofs.',
    whatItIs:
      'EPDM is a synthetic rubber roofing membrane supplied in sheets and installed over a prepared roof deck using the selected system’s fixing and detailing method.',
    whereItMayFit:
      'EPDM may suit extensions, garages and other flat roofs when the roof layout, deck and edge details are compatible with the membrane system.',
    reasonsToConsider: [
      'A flexible sheet membrane for flat and low-slope roofs',
      'Can provide broad coverage, depending on roof size and sheet layout',
      'An alternative to felt and GRP worth discussing for suitable projects',
    ],
    considerations: [
      'The roof deck, edges, outlets and penetrations need proper preparation',
      'Sheet layout and joint details depend on the roof dimensions',
      'Compatibility with existing roof layers should be assessed before work',
    ],
    icon: CircleDot,
  },
]

export function getRoofingMaterial(pathname: string) {
  const slug = pathname.split('/').filter(Boolean).pop()?.replace(/\.html$/, '')
  return roofingMaterials.find((material) => material.slug === slug)
}
