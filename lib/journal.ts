import { IMG } from './images'

export type PostSection = { heading?: string; paragraphs: string[] }

export type Post = {
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  image: string
  body: PostSection[]
}

export const POSTS: Post[] = [
  {
    slug: 'planning-a-whole-home-palette',
    title: 'Planning a whole-home palette that holds together',
    category: 'Design Notes',
    date: 'March 2026',
    readTime: '7 min read',
    excerpt: 'How we build one quiet colour story across every room, so a large Atlanta home feels composed rather than assembled.',
    image: IMG.living14,
    body: [
      {
        paragraphs: [
          'A whole-home palette is not a list of paint colours. It is a set of relationships: how the warm white in the entry meets the grey-green of the study, how oak flooring sits against limestone, how a wool rug reads from the stair landing. When those relationships are settled early, every later decision becomes easier and the house feels like one thought rather than a series of rooms decorated one at a time.',
          'We begin with the fixed elements, because they cannot be argued with. Flooring, stone, cabinetry, roof tone and the colour of the view outside the windows all set the terms. In Atlanta, where mature tree canopy fills so many windows with green for much of the year, we pay particular attention to how interior colour behaves against that backdrop. Warm neutrals with a trace of grey tend to sit comfortably beside it, while very yellow whites can look sallow in summer light.',
        ],
      },
      {
        heading: 'Choose a family, not a colour',
        paragraphs: [
          'Rather than choosing a single hue, we choose a family of three or four tones that share the same undertone. A common example is a soft stone white, a deeper greige, a muted sage and a near-black charcoal for contrast. Each room draws from the family in different proportions, so the dining room might lean deep and enclosed while the kitchen stays pale and open, yet both clearly belong to the same house.',
          'Undertone is where most palettes go wrong. Two colours that look identical on a chip can fight each other once they share a wall line. We test every paint sample at large scale, on two walls of each room, and look at them at nine in the morning, at noon and again under evening lamplight before committing.',
        ],
      },
      {
        heading: 'Let transitions do the work',
        paragraphs: [
          'The moments where one room opens into another are where a palette either succeeds or fails. We treat doorways, stair halls and sightlines as deliberate transitions, repeating one material or tone on both sides of the threshold. A brass hardware finish, a trim colour or a single recurring fabric is often enough to carry the eye through without the rooms feeling identical.',
          'Texture matters as much as colour in a restrained scheme. A limited palette becomes rich when linen, bouclé, honed stone, aged oak and hand-finished plaster are layered together. If everything is smooth, the result reads as flat; if everything is tactile, it reads as busy. We aim for roughly one tactile surface in every sightline.',
        ],
      },
      {
        heading: 'Where to place the strong notes',
        paragraphs: [
          'Every considered palette needs a few places of real depth. We usually reserve the darkest tones for rooms that are used in the evening, such as a library, a powder room or a primary bedroom, where lamplight makes deep colour feel enveloping rather than heavy. The result is a house with a calm daytime character and a more intimate one after dark.',
          'If you are planning a renovation or a full furnishing programme, the most valuable step is to settle the palette before ordering anything with a long lead time. Custom upholstery and made-to-order rugs are difficult to adjust later, and a clear palette protects you from expensive corrections.',
        ],
      },
    ],
  },
  {
    slug: 'trade-only-sourcing-explained',
    title: 'Trade-only sourcing, explained',
    category: 'Sourcing',
    date: 'February 2026',
    readTime: '6 min read',
    excerpt: 'What trade-only really means, why the best workrooms sell through designers, and how that access benefits you.',
    image: IMG.bath2,
    body: [
      {
        paragraphs: [
          'Some of the finest furniture, fabric and lighting in the world is never shown on a public website. Makers of upholstery frames, hand-woven textiles and artisan lighting often sell only through design professionals. This is what the industry means by trade-only, and it is one of the least understood parts of how a well-appointed home comes together.',
          'The reason is practical rather than exclusive. A small workroom building sofa frames by hand cannot support a retail operation, a returns department and a showroom. Selling through designers means each order arrives specified, measured and approved, which allows the maker to focus on craft and to keep quality consistent.',
        ],
      },
      {
        heading: 'What access actually gives you',
        paragraphs: [
          'The first benefit is range. Through our studio accounts we can specify from showrooms in Atlanta, High Point and New York, and from workrooms in Europe that do not sell direct. That means pieces in scale, finish and proportion that retail catalogues rarely offer.',
          'The second is accuracy. A designer places an order with full dimensions, fabric grades, finish selections and delivery requirements. Mistakes are caught before production begins, not after a sofa has been carried to the wrong room.',
          'The third is accountability. When something arrives damaged or off-sample, we manage the claim directly with the vendor. You are not left to argue with a call centre about a four-month-old order.',
        ],
      },
      {
        heading: 'How pricing works',
        paragraphs: [
          'Trade pricing is frequently misunderstood. Trade discounts are not a promise that everything costs less; many trade-only pieces are priced at a premium because they are built to a higher standard. What the trade relationship provides is a defined wholesale price to the studio, which we then pass through transparently according to the terms of your agreement.',
          'This is why we show vendor pricing in your proposal rather than hiding it inside a mark-up. You can see what each piece costs, what our fee is, and where the value sits.',
        ],
      },
      {
        heading: 'Is it right for every project?',
        paragraphs: [
          'Not always. For a rental or a room that will change in two years, a considered retail purchase is often the sensible choice, and we are happy to say so. Trade-only sourcing earns its place where longevity matters: primary seating, dining tables, rugs, lighting and anything that will be used daily for a decade or more.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-your-home-for-installation-week',
    title: 'Preparing your home for installation week',
    category: 'Process',
    date: 'January 2026',
    readTime: '6 min read',
    excerpt: 'A calm, practical guide to the days before and during installation, so the reveal feels effortless.',
    image: IMG.living15,
    body: [
      {
        paragraphs: [
          'Installation week is the most visible stage of a project and, handled well, the most enjoyable. Months of planning arrive at the door in a few days, and the quality of that week depends heavily on preparation. A little groundwork from you and from us means the house transforms smoothly and without stress.',
          'Our installation team typically arrives with a lead installer, a second pair of hands for heavy pieces, and a styling lead who oversees the final layers. Everything is pre-staged in our warehouse, inspected for damage and tagged by room, so unpacking in your home is orderly and quick.',
        ],
      },
      {
        heading: 'Clear the path',
        paragraphs: [
          'The most useful thing you can do is clear access. Move cars so the delivery vehicle can park close to the entrance, remove loose rugs and objects from hallways, and let us know about narrow stairs, tight elevators or anything that might restrict a large sofa. In Atlanta townhomes and condominiums, building rules can limit delivery windows, so we confirm these with management in advance.',
          'If you are living in the home during installation, we suggest identifying one room that remains a quiet retreat for the duration. We will work around it and leave it for last.',
        ],
      },
      {
        heading: 'Protect what matters',
        paragraphs: [
          'We lay floor protection on every route and wear shoe covers inside. Fragile items, art and personal belongings are best moved to a closet or a closed room beforehand. If you have pets, arrange for them to stay elsewhere for the first day; open doors and unfamiliar crates are stressful for animals and a hazard for installers carrying furniture.',
        ],
      },
      {
        heading: 'Let the layers arrive in order',
        paragraphs: [
          'We install in a deliberate sequence: large furniture first, then rugs and lighting, then art and mirrors, and finally the small objects, books, textiles and flowers that make a room feel inhabited. Resist the urge to review each room mid-way. A space can look sparse at the halfway point and then settle beautifully once the last layer is placed.',
          'On the final afternoon we walk the entire home with you, room by room. We note any adjustments, from a lamp that needs moving to a cushion that should be firmer, and we return within a few days to complete them. Most clients tell us this walk-through is their favourite part of the whole project.',
        ],
      },
    ],
  },
  {
    slug: 'choosing-stone-for-a-kitchen',
    title: 'Choosing stone for a kitchen you will love for decades',
    category: 'Materials',
    date: 'December 2025',
    readTime: '7 min read',
    excerpt: 'Marble, quartzite, limestone and honed granite compared honestly, with notes on patina, upkeep and light.',
    image: IMG.kitchen4,
    body: [
      {
        paragraphs: [
          'A kitchen worktop is touched more than almost any other surface in a home, so the choice of stone deserves care. The best material is rarely the one that looks most dramatic in a showroom slab; it is the one whose character you can live with, including how it will look in ten years rather than on installation day.',
          'We always ask clients how they actually cook. A household that entertains with red wine and lemon on the counter has different needs from one that mostly reheats and assembles. Honest answers prevent disappointment.',
        ],
      },
      {
        heading: 'Marble and the honest patina',
        paragraphs: [
          'Marble is beautiful and soft. It will etch where acid touches it and develop a gentle patina over time. Some clients love this; they see it as the mark of a kitchen that is used. Others find it stressful. A honed finish disguises etching far better than a polished one, and sealing helps with staining, though it does not stop etching.',
        ],
      },
      {
        heading: 'Quartzite and the harder choice',
        paragraphs: [
          'True quartzite offers much of the visual softness of marble with greater hardness and resistance to heat and acid. It varies enormously in quality, and some stones sold under the name are in fact marble. We source from trusted stone yards, test samples with lemon juice and a steel blade, and view full slabs in person before selecting.',
        ],
      },
      {
        heading: 'Limestone, granite and the quieter options',
        paragraphs: [
          'Honed limestone brings a matte, almost plaster-like softness that suits calm, tonal kitchens, though it needs a more careful sealing routine. Honed or leathered granite is extremely resilient and has become considerably more refined, with pale, subtly veined options that would have been hard to find a decade ago.',
          'For islands we often mix materials, using a statement stone on the island and a more restrained surface on the perimeter. This lets a beautiful slab be the focal point without making the entire kitchen precious.',
        ],
      },
      {
        heading: 'See the slab, not the sample',
        paragraphs: [
          'Whatever you choose, view the actual slabs. Natural stone varies from block to block, and a small sample cannot show you the movement across a full piece. We travel with clients to the stone yard, lay out the veining against the cabinetry plan, and mark exactly where each cut will fall.',
        ],
      },
    ],
  },
  {
    slug: 'layering-lighting-in-a-living-room',
    title: 'Layering lighting in a living room',
    category: 'Design Notes',
    date: 'November 2025',
    readTime: '6 min read',
    excerpt: 'Why a single overhead fixture never works, and how ambient, task and accent light create atmosphere.',
    image: IMG.living16,
    body: [
      {
        paragraphs: [
          'Light is the most underestimated element of interior design. A beautifully furnished room can feel flat and institutional under poor lighting, while a modest one can feel warm and generous when light is layered with care. The principle is simple: no single source should do all the work.',
          'We think of a living room as having three layers of light, each with its own role, and we plan all three before furniture is finalised.',
        ],
      },
      {
        heading: 'Ambient light sets the mood',
        paragraphs: [
          'Ambient light is the general glow of the room. Rather than relying on one central fixture, we prefer a combination of dimmable wall sconces, a considered pendant or chandelier and discreet recessed fittings on separate circuits. Every circuit should be on a dimmer; the ability to lower the room in the evening is worth more than any fixture.',
        ],
      },
      {
        heading: 'Task light is for living',
        paragraphs: [
          'Reading chairs need a lamp at the right height and position, typically with the shade bottom level with your shoulder when seated. Desks and consoles benefit from a focused source. Good task lighting allows the ambient layer to remain soft, since you are not asking it to illuminate a book.',
        ],
      },
      {
        heading: 'Accent light adds depth',
        paragraphs: [
          'Accent light draws attention to art, shelving and architectural detail. Picture lights, small adjustable spots and low-level lamps on bookcases give a room dimension after dark. We specify warm colour temperatures, usually between 2200K and 2700K, and insist on high colour rendering so that fabrics and finishes appear true.',
          'Candlelight, firelight and the glow of a lamp in the corner are what people remember about a room in the evening. If your house has a fireplace, plan lighting that supports it rather than competes with it.',
        ],
      },
      {
        heading: 'Plan it early',
        paragraphs: [
          'The most effective lighting is decided before walls are closed. Switch positions, floor outlets for lamps and sconce wiring are inexpensive during construction and costly afterwards. If you are renovating, bring us in early enough to place these with intention.',
        ],
      },
    ],
  },
  {
    slug: 'investing-in-custom-upholstery',
    title: 'Investing in custom upholstery',
    category: 'Sourcing',
    date: 'October 2025',
    readTime: '6 min read',
    excerpt: 'Frames, fillings and fabrics: what separates a sofa that lasts a lifetime from one that sags in three years.',
    image: IMG.stairs2,
    body: [
      {
        paragraphs: [
          'Upholstery is the part of a home where quality is least visible and matters most. Two sofas can look identical in a photograph and perform entirely differently after three years of daily use. Understanding what lies beneath the fabric helps explain why custom pieces cost what they do.',
          'The structure is the frame. A well-made frame is kiln-dried hardwood, joined with dowels and corner blocks rather than staples alone. It will not twist or creak, and it will hold its shape for decades. Frames built from cheaper softwood or engineered board may feel fine in a showroom and loosen within a few years.',
        ],
      },
      {
        heading: 'What sits inside',
        paragraphs: [
          'Seat comfort depends on the suspension and fill. Eight-way hand-tied springs, long the standard in fine upholstery, distribute weight evenly and recover well. Over them, a combination of high-density foam wrapped with feather and down gives a seat that looks tailored but feels yielding. Pure down is luxurious but needs plumping; foam alone can feel dead and flatten.',
          'Custom work lets you adjust all of this: seat height, depth, firmness and back angle. We measure the people who will actually use the sofa, because a tall household and a petite one need different proportions.',
        ],
      },
      {
        heading: 'Fabric is a decision about life, not just looks',
        paragraphs: [
          'Performance fabrics have improved dramatically, and many now have the hand and drape of natural fibres. For households with children and pets we often recommend performance linens and woven chenilles, or leather that develops patina. Delicate silks and velvets suit rooms used less frequently.',
          'Always ask for the fabric rub count, known as the Martindale or double rub rating, and request a strike-off or full cutting before approving. Colour on a screen is unreliable.',
        ],
      },
      {
        heading: 'Lead times and the value of patience',
        paragraphs: [
          'Custom upholstery typically takes sixteen to twenty-four weeks from approval to delivery. This is why we plan seating first on any project. A sofa that is made to measure, properly built and reupholstered once in its life is far less expensive over thirty years than replacing a lesser piece every five.',
        ],
      },
    ],
  },
]

export function getPost(slug: string) {
  return POSTS.find(p => p.slug === slug)
}
