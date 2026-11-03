export const business = {
  name: 'Big Sky Boundaries',
  legalName: 'Big Sky Boundaries, LLC',
  phone: '406-696-7571',
  phoneHref: 'tel:+14066967571',
  street: '503 N 25th Street',
  city: 'Billings',
  state: 'MT',
  zip: '59101',
  hours: 'Mon to Sat, 7 AM to close',
  founded: 2015,
  owner: 'Dillon Ness',
  facebook: 'https://www.facebook.com/bigskyboundaries/',
  googleReviews: 'https://www.google.com/search?q=Big+Sky+Boundaries+Billings+MT+reviews',
  rating: '5.0',
  reviewCount: 20,
};

export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'Fencing',
    href: '/residential/',
    children: [
      { label: 'Residential', href: '/residential/' },
      { label: 'Commercial', href: '/commercial/' },
      { label: 'Farm & Ranch', href: '/farm-ranch/' },
    ],
  },
  {
    label: 'Fence Types',
    href: '/fence-types/',
    children: [
      { label: 'Cedar & Wood', href: '/fence-types/#cedar' },
      { label: 'Vinyl', href: '/fence-types/#vinyl' },
      { label: 'Wrought Iron', href: '/fence-types/#iron' },
      { label: 'Chain Link', href: '/fence-types/#chain-link' },
      { label: 'Barbed & Ranch Wire', href: '/fence-types/#ranch-wire' },
    ],
  },
  { label: 'Projects', href: '/projects/' },
  { label: 'Areas Served', href: '/areas-served/' },
  { label: 'About', href: '/about/' },
];

export const towns = [
  'Billings', 'Billings Heights', 'Lockwood', 'Laurel', 'Shepherd', 'Huntley',
  'Worden', 'Ballantine', 'Park City', 'Columbus', 'Red Lodge', 'Roundup',
  'Hardin', 'Joliet', 'Bridger', 'Absarokee',
];

export type FenceType = {
  id: string;
  name: string;
  short: string;
  bestFor: string;
  height: string;
  upkeep: string;
  warranty: string;
  image: string;
  alt: string;
  body: string[];
};

export const fenceTypes: FenceType[] = [
  {
    id: 'cedar',
    name: 'Cedar & Wood',
    short: 'Privacy, 6 ft. Stain every 3 to 5 years.',
    bestFor: 'Privacy fence for homes and HOA lots. Blocks wind and keeps dogs in.',
    height: '6 ft (4 ft picket available)',
    upkeep: 'Stain or seal every 3 to 5 years',
    warranty: 'Manufacturer plus 1-year installation',
    image: '/images/cedar-privacy-sign.jpg',
    alt: 'Cedar privacy fence installed by Big Sky Boundaries in Billings',
    body: [
      'Cedar is the classic Billings privacy fence. It looks right against a house, blocks the wind, and it is the most affordable way to get a full six feet of privacy.',
      'We build with cedar pickets on treated posts set 36 inches deep in concrete, with steel post options for long runs that take a lot of wind. Dog-ear, flat-top, and board-on-board styles, plus matching gates.',
      'Cedar does need stain or sealer every few years to keep its color. We offer staining on new fence and on fence we did not build.',
    ],
  },
  {
    id: 'vinyl',
    name: 'Vinyl',
    short: 'Privacy or 3-rail. No maintenance.',
    bestFor: 'Privacy or ranch-rail look with no upkeep. Popular on new builds.',
    height: '4 to 6 ft',
    upkeep: 'Hose it off',
    warranty: 'Lifetime manufacturer plus 1-year installation',
    image: '/images/vinyl-white-run.jpg',
    alt: 'White vinyl privacy fence installed by Big Sky Boundaries',
    body: [
      'Vinyl costs more than cedar up front and then costs nothing after that. No staining, no warping, no rot. It stays white.',
      'We install National Vinyl Products fence, which carries a lifetime manufacturer warranty, in privacy, semi-private, picket, and 2-rail or 3-rail ranch styles. White and tan are the usual colors.',
      'Vinyl is the most common choice on new construction around Billings Heights, Lockwood, and Laurel, and it is what most HOAs are expecting.',
    ],
  },
  {
    id: 'iron',
    name: 'Wrought Iron',
    short: 'Front yards, pools, gates.',
    bestFor: 'Front yards, pool enclosures, commercial entries, and driveway gates.',
    height: '4 to 6 ft',
    upkeep: 'Powder coated. None for years.',
    warranty: 'Manufacturer plus 1-year installation',
    image: '/images/iron-fence-stone-wall.jpg',
    alt: 'Black ornamental iron fence on a stone wall in front of a Billings home',
    body: [
      'Ornamental iron keeps the view and still keeps people and pets where they belong. It is what we recommend for front yards, pools, and anywhere the fence is part of the look of the house.',
      'Panels are powder-coated steel in black or bronze, with flat-top, spear-top, and arched styles. We set them on steel posts and can mount them on stone or block walls.',
      'Iron is also the standard for commercial entries and driveway gates. We build and hang the gates and can coordinate with your gate-operator installer.',
    ],
  },
  {
    id: 'chain-link',
    name: 'Chain Link',
    short: 'Yards and security. Black or galvanized.',
    bestFor: 'Equipment yards, shops, storage, back lots, ball fields, dog runs.',
    height: '4 to 8 ft',
    upkeep: 'None',
    warranty: 'Manufacturer plus 1-year installation',
    image: '/images/chainlink-vermeer-yard.jpg',
    alt: 'Black chain link fence around an equipment yard in Billings',
    body: [
      'Chain link is the workhorse. It is the lowest cost per foot, it goes up fast, and it lasts for decades with no maintenance.',
      'We install galvanized and black vinyl-coated chain link in 9-gauge and 11-gauge, from 4 feet for a back yard up to 8 feet with barbed-wire arms for a commercial yard. Privacy slats are available in several colors.',
      'Most of our commercial work is chain link: equipment yards, storage lots, shops, and new construction perimeters.',
    ],
  },
  {
    id: 'ranch-wire',
    name: 'Barbed & Ranch Wire',
    short: 'Pasture and property lines.',
    bestFor: 'Pasture, property lines, corrals, and acreage. Priced by the foot.',
    height: '4 ft, 4 or 5 strand',
    upkeep: 'Tighten after the first winter',
    warranty: '1-year installation',
    image: '/images/barbed-wire-post.jpg',
    alt: 'Barbed wire ranch fence on treated posts outside Billings',
    body: [
      'This is where Big Sky Boundaries started. Barbed wire, smooth wire, and woven wire on treated wood or steel T-posts, with wood braces at the corners and gates.',
      'We run Red Brand wire, 4-strand or 5-strand, and we build corrals, round pens, and wire-filled rail fence for horses and cattle.',
      'Ranch fence is priced by the foot, and we will fence as many miles as you need. We work anywhere in south-central Montana.',
    ],
  },
];

export type Project = {
  image: string;
  alt: string;
  title: string;
  where: string;
  segment: 'Residential' | 'Commercial' | 'Farm & Ranch';
  type: string;
};

export const projects: Project[] = [
  { image: '/images/chainlink-vermeer-yard.jpg', alt: 'Black chain link fence around an equipment yard', title: 'Black chain link equipment yard', where: 'Billings', segment: 'Commercial', type: 'Chain Link' },
  { image: '/images/vinyl-white-corner.jpg', alt: 'White vinyl privacy fence corner', title: 'White vinyl privacy, 6 ft', where: 'Billings Heights', segment: 'Residential', type: 'Vinyl' },
  { image: '/images/vinyl-white-run.jpg', alt: 'White vinyl privacy fence along a new lot', title: 'White vinyl privacy on a new build', where: 'Lockwood', segment: 'Residential', type: 'Vinyl' },
  { image: '/images/cedar-privacy-sign.jpg', alt: 'Cedar privacy fence with Big Sky Boundaries sign', title: 'Cedar privacy fence', where: 'Billings', segment: 'Residential', type: 'Cedar & Wood' },
  { image: '/images/iron-fence-stone-wall.jpg', alt: 'Black ornamental iron fence on a stone wall', title: 'Ornamental iron on stone wall', where: 'Billings', segment: 'Residential', type: 'Wrought Iron' },
  { image: '/images/ranch-rail-fence.jpg', alt: 'Round-rail wood ranch fence in front of a home on acreage', title: 'Round-rail fence on acreage', where: 'Shepherd', segment: 'Farm & Ranch', type: 'Cedar & Wood' },
  { image: '/images/barbed-wire-post.jpg', alt: 'Barbed wire fence on treated posts along a field', title: '4-strand barbed wire, Red Brand', where: 'Huntley', segment: 'Farm & Ranch', type: 'Barbed & Ranch Wire' },
  { image: '/images/corral-panels.jpg', alt: 'Wood and wire corral panels', title: 'Corral and wire-filled rail', where: 'Laurel', segment: 'Farm & Ranch', type: 'Barbed & Ranch Wire' },
  { image: '/images/crew-welding-corral.jpg', alt: 'Crew member welding a corral panel', title: 'Welded pipe corral', where: 'Worden', segment: 'Farm & Ranch', type: 'Barbed & Ranch Wire' },
  { image: '/images/chainlink-privacy-slats.jpg', alt: 'Chain link fence with privacy slats', title: 'Chain link with privacy slats', where: 'Billings', segment: 'Commercial', type: 'Chain Link' },
  { image: '/images/vinyl-tan-privacy.jpg', alt: 'Tan vinyl privacy fence around a backyard garden', title: 'Tan vinyl privacy', where: 'Billings', segment: 'Residential', type: 'Vinyl' },
  { image: '/images/crew-vinyl-install.jpg', alt: 'Crew installing white vinyl fence in winter', title: 'Vinyl privacy, installed in January', where: 'Billings', segment: 'Residential', type: 'Vinyl' },
  { image: '/images/wood-privacy-gate.jpg', alt: 'Dark stained wood privacy fence section', title: 'Stained wood privacy section', where: 'Laurel', segment: 'Residential', type: 'Cedar & Wood' },
];
