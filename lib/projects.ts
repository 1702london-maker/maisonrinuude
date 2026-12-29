import { IMG, type ImgKey } from './images'

export type Project = {
  slug: string
  title: string
  location: string
  type: 'Residence' | 'Estate' | 'Studio' | 'Penthouse'
  year: string
  size: string
  summary: string
  story: string[]
  scope: string[]
  hero: string
  gallery: string[]
}

const g = (...keys: ImgKey[]) => keys.map(k => IMG[k])

export const PROJECTS: Project[] = [
  {
    slug: 'buckhead-residence',
    title: 'The Buckhead Residence',
    location: 'Buckhead, Atlanta',
    type: 'Residence',
    year: '2025',
    size: '6,200 sq ft',
    summary: 'A family home reworked around light, stone and quiet colour.',
    story: [
      'The clients bought a well-built but dated house and wanted it to feel calm, layered and genuinely lived in. We began by rethinking circulation, opening the kitchen to the garden room and giving the formal living space a softer, more relaxed footprint.',
      'Materials were kept honest: honed limestone, oiled oak, bouclé and wool. Every piece of furniture was either custom made or sourced through trade-only workrooms, so nothing in the house can be found on a retail floor.',
    ],
    scope: ['Full-home design', 'Custom millwork', 'Furniture and lighting', 'Art curation', 'Installation'],
    hero: IMG.living1,
    gallery: g('bedroom14', 'kitchen9', 'dining6', 'exterior4', 'bath6', 'stairs6', 'furniture6', 'lighting6', 'library5'),
  },
  {
    slug: 'inman-park-townhome',
    title: 'The Inman Park Townhome',
    location: 'Inman Park, Atlanta',
    type: 'Residence',
    year: '2025',
    size: '3,400 sq ft',
    summary: 'A historic townhome given a confident, contemporary interior.',
    story: [
      'Original brick, tall windows and heart-pine floors set the tone. Our job was to add warmth and polish without erasing the character that drew the owners to the neighbourhood.',
      'We introduced a restrained palette of charcoal, bone and smoked oak, then layered texture through rugs, linen drapery and hand-finished plaster.',
    ],
    scope: ['Concept and space planning', 'Window treatments', 'Lighting design', 'Styling'],
    hero: IMG.living3,
    gallery: g('bedroom15', 'kitchen10', 'dining7', 'exterior5', 'bath7', 'stairs7', 'furniture7', 'lighting7', 'library6'),
  },
  {
    slug: 'alpharetta-estate',
    title: 'The Alpharetta Estate',
    location: 'Alpharetta, Georgia',
    type: 'Estate',
    year: '2024',
    size: '11,000 sq ft',
    summary: 'An estate designed for hosting, with private retreats within.',
    story: [
      'A large property needs both generosity and intimacy. We designed grand entertaining rooms that still feel human, then balanced them with a library, a sitting room and a primary suite built for quiet.',
      'Over eighteen months our project manager coordinated architects, millworkers, stone fabricators and more than forty vendors to deliver the house in a single installation week.',
    ],
    scope: ['Estate-wide design', 'Architectural detailing', 'Trade purchasing', 'Project management', 'Two-year care plan'],
    hero: IMG.exterior1,
    gallery: g('bedroom16', 'kitchen11', 'dining8', 'exterior6', 'bath8', 'stairs8', 'furniture8', 'lighting8', 'library7'),
  },
  {
    slug: 'midtown-penthouse',
    title: 'The Midtown Penthouse',
    location: 'Midtown, Atlanta',
    type: 'Penthouse',
    year: '2024',
    size: '2,800 sq ft',
    summary: 'A skyline apartment with gallery-like restraint and warmth.',
    story: [
      'Floor-to-ceiling glass and a collector client called for a calm, gallery-like backdrop. We kept walls pale, introduced deep charcoal anchors and let sculptural furniture carry the room.',
      'Custom lighting and acoustic textiles soften the space so it feels as good at night as it does in daylight.',
    ],
    scope: ['Full interior design', 'Art placement', 'Custom furniture', 'Lighting'],
    hero: IMG.living7,
    gallery: g('bedroom17', 'kitchen12', 'dining9', 'exterior7', 'bath9', 'stairs9', 'furniture9', 'lighting9', 'library8'),
  },
  {
    slug: 'sandy-springs-retreat',
    title: 'The Sandy Springs Retreat',
    location: 'Sandy Springs, Georgia',
    type: 'Residence',
    year: '2023',
    size: '4,900 sq ft',
    summary: 'A relaxed family home that still feels considered and elevated.',
    story: [
      'Three children, two dogs and a love of entertaining. The brief was beauty that could survive real life, so we specified performance fabrics, durable stone and finishes that age well.',
      'The result is a home that photographs beautifully and still welcomes muddy shoes.',
    ],
    scope: ['Main living areas', 'Kitchen and dining', 'Outdoor living', 'Styling'],
    hero: IMG.living9,
    gallery: g('bedroom18', 'kitchen13', 'dining10', 'exterior8', 'bath10', 'stairs10', 'furniture10', 'lighting10', 'library9'),
  },
  {
    slug: 'roswell-modern',
    title: 'The Roswell Modern',
    location: 'Roswell, Georgia',
    type: 'Studio',
    year: '2023',
    size: '2,200 sq ft',
    summary: 'A compact modern home where every detail has been edited.',
    story: [
      'In a smaller home every object has to earn its place. We designed built-in storage, a single hero light fixture per room and a tightly edited palette.',
      'The owners tell us the house feels twice its size, and far more peaceful.',
    ],
    scope: ['Space planning', 'Built-ins', 'Furniture and lighting', 'Styling'],
    hero: IMG.living11,
    gallery: g('bedroom19', 'kitchen14', 'dining11', 'exterior9', 'bath11', 'stairs11', 'furniture11', 'lighting11', 'bedroom20'),
  },
]

export const getProject = (slug: string) => PROJECTS.find(p => p.slug === slug)
