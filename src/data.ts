import { MenuItem, WineItem, Testimonial, EventItem, GalleryItem, BlogPost } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 's1',
    name: 'Imperial Caviar & Gold Leaf',
    description: 'Beluga caviar served on mother-of-pearl, layered with ultra-chilled crème fraîche, gold leaf highlights, and warm, delicate buckwheat blinis.',
    price: 185,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    tags: ['Signature', 'Gluten-Free Available'],
    pairing: 'Dom Pérignon Vintage 2013',
    chefNote: 'Our Beluga is responsibly sourced and kept at a precise 2°C until the moment it touches your palate.',
    nutrition: {
      calories: 320,
      allergens: ['Dairy', 'Gluten']
    }
  },
  {
    id: 's2',
    name: 'Hokkaido Sea Scallop Crudo',
    description: 'Paper-thin slices of cold-water scallops, infused with blood orange ponzu, white truffle oil pearls, finger lime caviar, and micro shiso.',
    price: 48,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800',
    tags: ['Raw', 'Gluten-Free'],
    pairing: 'Kistler Vineyards Chardonnay 2021',
    chefNote: 'The delicate citrus of blood orange elevates the natural mineral sweetness of the Hokkaido deep-water scallops.',
    nutrition: {
      calories: 190,
      allergens: ['Shellfish']
    }
  },
  {
    id: 's3',
    name: 'Black Truffle Foie Gras',
    description: 'Pan-seared duck liver medallion on caramelized heirloom pear, reduction of 25-year aged Modena balsamic, showered with shaved Périgord black truffles.',
    price: 64,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=800',
    tags: ['Chef Special'],
    pairing: 'Château d\'Yquem Sauternes 2016',
    chefNote: 'The Sauternes pairing is not suggested—it is a mandatory sensory journey.',
    nutrition: {
      calories: 450,
      allergens: ['Gluten', 'Sulfite']
    }
  },
  {
    id: 'm1',
    name: 'A5 Wagyu Strip Steak',
    description: 'Miyazaki prefecture A5 sirloin steak, precisely seared on charcoal, glazed with aged sweet soy, black garlic purée, and forest-harvested chanterelles.',
    price: 240,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    tags: ['Signature', 'Highly Requested'],
    pairing: 'Château Margaux Grand Vin 2012',
    chefNote: 'Cooked medium-rare to let the extraordinary marbling melt precisely at your body temperature.',
    nutrition: {
      calories: 820,
      allergens: ['Soy', 'Gluten']
    }
  },
  {
    id: 'm2',
    name: 'Line-Caught Chilean Sea Bass',
    description: 'Poached in lemongrass-infused lobster butter, nestled over heirloom baby bok choy and a rich, golden saffron-vanilla foam.',
    price: 78,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    tags: ['Gluten-Free'],
    pairing: 'Puligny-Montrachet Premier Cru 2020',
    chefNote: 'The fish is caught sustainably off deep channels and handled with extreme delicacy to preserve its silky, buttery flakes.',
    nutrition: {
      calories: 540,
      allergens: ['Fish', 'Dairy']
    }
  },
  {
    id: 'm3',
    name: 'Périgord Truffle Duck Breast',
    description: 'Dry-aged maple leaf duck breast, glazed with wild lavender honey and lavender spice, served with honey-parsnip purée and natural jus.',
    price: 68,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1514944224746-6bba5b0985c2?auto=format&fit=crop&q=80&w=800',
    tags: ['Dry Aged'],
    pairing: 'Domaine de la Romanée-Conti Pinot Noir 2018',
    chefNote: 'We dry-age our duck in-house for 14 days under pink Himalayan salt bricks to concentrate the beautiful deep flavours.',
    nutrition: {
      calories: 680,
      allergens: ['Dairy']
    }
  },
  {
    id: 'd1',
    name: 'Aura Golden Soufflé',
    description: '72% Araguani single-origin Venezuelan chocolate, light-as-air rise, salted-caramel center, served with Madagascan vanilla pod gelato and 24k gold leaf.',
    price: 32,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800',
    tags: ['Award Winner'],
    pairing: 'Taylor Fladgate 40-Year Old Tawny Port',
    chefNote: 'Baked to order. Please allow 15 minutes for our pastry team to construct this masterpiece.',
    nutrition: {
      calories: 480,
      allergens: ['Dairy', 'Eggs', 'Gluten']
    }
  },
  {
    id: 'd2',
    name: 'Deconstructed Emerald Matcha Sphere',
    description: 'Ceremonial-grade Uji matcha white chocolate shell, yuzu curd core, toasted black sesame sand, and a liquid nitrogen lemongrass vapor cascade.',
    price: 28,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
    tags: ['Molecular Gastronomy', 'Vegetarian'],
    pairing: 'Sake Junmai Daiginjo "Pinnacle"',
    chefNote: 'The sharp acidity of the yuzu core pierces beautifully through the rich matcha-infused organic white chocolate.',
    nutrition: {
      calories: 380,
      allergens: ['Dairy', 'Sesame']
    }
  }
];

export const WINE_ITEMS: WineItem[] = [
  {
    id: 'w1',
    name: 'Dom Pérignon Luminous Rose',
    vintage: '2008',
    region: 'Champagne, France',
    description: 'Brilliant notes of wild strawberries, smoked citrus peel, and warm brioche. Silky texture with absolute precise minerality.',
    price: 720,
    type: 'champagne',
    rating: '98 pts RP',
    pairingNotes: 'Pairs wonderfully with our Imperial Caviar and Hokkaido Scallop Crudo.'
  },
  {
    id: 'w2',
    name: 'Kistler "Trenton Roadhouse" Chardonnay',
    vintage: '2020',
    region: 'Russian River Valley, USA',
    description: 'Opulent bouquet of honeysuckle, lemon curd, crushed sea rocks, and perfectly integrated french oak.',
    price: 280,
    type: 'white',
    rating: '96 pts WS',
    pairingNotes: 'Our absolute recommendation with the Line-Caught Chilean Sea Bass.'
  },
  {
    id: 'w3',
    name: 'Château Margaux Grand Vin Premier Grand Cru Classé',
    vintage: '2012',
    region: 'Margaux, Bordeaux, France',
    description: 'An ethereal combination of sweet dark currants, violets, graphite, and velvet-like tannins that linger for minutes.',
    price: 1350,
    type: 'red',
    rating: '99 pts WA',
    pairingNotes: 'Designed to elevate the Miyazaki A5 Wagyu Strip Steak to another plane.'
  },
  {
    id: 'w4',
    name: 'Domaine de la Romanée-Conti "La Tâche" Grand Cru',
    vintage: '2018',
    region: 'Vosne-Romanée, Burgundy, France',
    description: 'Breathtaking layers of crushed raspberries, damp forest loam, sweet exotic spices, and flawless architectural structure.',
    price: 4200,
    type: 'red',
    rating: '100 pts RP',
    pairingNotes: 'The absolute pinnacle of Pinot Noir. Best enjoyed alongside our dry-aged Périgord Truffle Duck Breast.'
  },
  {
    id: 'w5',
    name: 'Château d\'Yquem Sauternes',
    vintage: '2016',
    region: 'Sauternes, France',
    description: 'Rich nectar of dried apricots, honeyed ginger, saffron, white flowers, balanced by perfectly sharp, cleansing acidity.',
    price: 490,
    type: 'white',
    rating: '98 pts WS',
    pairingNotes: 'Sip slowly alongside the Truffle Foie Gras or our Aura Golden Soufflé.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Lady Genevieve Sterling',
    role: 'Michelin Guide Reviewer',
    comment: 'Maison Aurelia does not simply feed you; it orchestrates a silent opera of textures, temperatures, and tastes. The Miyazaki A5 is transcendent, and the gold-infused atmosphere feels incredibly private and elite.',
    rating: 5,
    date: 'March 2026'
  },
  {
    id: 't2',
    name: 'Marcus Vance',
    role: 'Connoisseur Magazine',
    comment: 'The wine cellar program curated here is unrivaled globally. Tasting DRC La Tâche alongside dry-aged duck under the dim spotlighting was a cinematic experience that I will remember for the rest of my days.',
    rating: 5,
    date: 'May 2026'
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    role: 'Gastronomy International',
    comment: 'An architectural and culinary marvel. Executive Chef Antoine Blanc plays with sensory layers in a way that feels futuristic yet deeply grounded in classical French mastery. Absolute perfection.',
    rating: 5,
    date: 'June 2026'
  }
];

export const EVENTS: EventItem[] = [
  {
    id: 'e1',
    title: 'The Solstice Truffle & Caviar Gala',
    date: 'August 14, 2026',
    time: '19:00 - 23:00',
    description: 'An exclusive 9-course black-tie sensory gala celebrating the arrival of fresh winter truffles from the Southern Hemisphere and Imperial Golden Almas Caviar.',
    price: 650,
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800',
    capacity: 'Strictly 24 guests',
    highlights: ['9-Course Tasting Menu', 'Rare Champagne Pairings', 'Live Classical Harpist', 'Caviar Masterclass']
  },
  {
    id: 'e2',
    title: 'Grand Cellar Vintage DRC Dinner',
    date: 'September 22, 2026',
    time: '20:00 - 23:30',
    description: 'A subterranean candlelit banquet showcasing five legendary vintages of Domaine de la Romanée-Conti, paired meticulously with custom creations.',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=800',
    capacity: 'Strictly 12 guests',
    highlights: ['5 DRC Vintages Poured', 'Private Vault Dining', 'Chef Antoine Private Dialogue', 'Custom Riedel Glass Gift']
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Grand Imperial Dining Room',
    category: 'ambiance',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800',
    aspect: 'landscape'
  },
  {
    id: 'g2',
    title: 'A5 Wagyu Over Flaming Charcoal',
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    aspect: 'portrait'
  },
  {
    id: 'g3',
    title: 'The Subterranean Iron-Gated Cellar',
    category: 'cellar',
    image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=800',
    aspect: 'square'
  },
  {
    id: 'g4',
    title: 'Matcha Sphere Molecular Presentation',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
    aspect: 'landscape'
  },
  {
    id: 'g5',
    title: 'Chef Antoine Blanc Plating the Scallop',
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    aspect: 'portrait'
  },
  {
    id: 'g6',
    title: 'Sommelier Selecting Bordeaux Vintage',
    category: 'cellar',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
    aspect: 'square'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Art of Cryogenic Molecular Gastronomy',
    excerpt: 'How Maison Aurelia uses liquid nitrogen vapors and thermal baths to create textural paradoxes that expand the culinary horizon.',
    content: `When a dish arrives at your table enveloped in a cascading fog of liquid nitrogen at -196°C, it is often dismissed as mere theatre. At Maison Aurelia, however, temperature is treated as an active ingredient. Under the watchful eye of Chef Antoine Blanc, the pastry and culinary teams deploy cryogenic techniques to manipulate textures in ways that classical cooking could never achieve.

The science behind our signature "Deconstructed Emerald Matcha Sphere" relies on extreme flash-freezing. By dropping yuzu-infused citrus curd into a pressurized liquid nitrogen stream, we instantly lock in its vibrant cellular moisture. This preserves an extraordinarily clean fruit taste without allowing any ice crystals to form.

We then encase this frozen heart in a hand-spun warm white chocolate shell. The result is a sensory juxtaposition: a warm, crackling exterior shell that gives way to an ultra-refreshing, cold liquid explosion. When you dine with us, you are experiencing the absolute frontier of culinary chemistry.`,
    author: 'Chef Antoine Blanc',
    date: 'April 12, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
    category: 'Culinary Science'
  },
  {
    id: 'b2',
    title: 'Whispers from the Soil: Deciphering Romanée-Conti',
    excerpt: 'A deep exploration into the ancient terroir of Vosne-Romanée and why its Pinot Noir commands legendary reverence.',
    content: `To understand the wines of Domaine de la Romanée-Conti is to listen to the whispers of French soil that has been farmed meticulously since the 13th century. It is a tiny, iron-rich limestone strip in Burgundy that produces Pinot Noir of such depth and complexity that it defies standard wine terminology.

Our chief sommelier recently returned from the estate, securing five rare cases of the 2018 "La Tâche" Grand Cru for our subterranean cellar vault. What makes this vintage so exceptional is the balance between power and silence. The vintage suffered a hot summer, yet the deep limestone bedrock of La Tâche retained enough moisture to gift the grapes a sparkling, vibrant acidity that balances the heavy, exotic spice notes.

When we decant a bottle of this vintage in our private cellar salon, we recommend a full 45 minutes of resting time. As the wine breathes, layers of damp black earth, crushed rose petals, and warm graphite unfold. It is an honor to curate these historical elixirs, and we invitation you to share in their magic.`,
    author: 'Jean-Louis Dupoint, Sommelier',
    date: 'May 28, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
    category: 'Wine Cellar Secrets'
  }
];
