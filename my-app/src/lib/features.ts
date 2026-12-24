import type { Feature } from '@/components/FeatureGallery';

/**
 * Three screens per product, captured from the running apps. Each has a flat
 * capture and, where it holds up offline, an HTML snapshot the gallery
 * renders live with the named element ringed.
 */
export const featureGalleries: Record<number, { heading: string; eyebrow?: string; widescreen?: boolean; features: Feature[] }> = {
  5: {
    heading: 'Contracts, read and remembered for you.',
    features: [
      {
        eyebrow: 'Overview',
        title: 'See what needs attention the moment you sign in',
        description:
          'The overview counts what’s expiring soon and what’s waiting on review, and turns each count into a shortcut. Ask a question about every contract from the same box.',
        image: '/products/ontract/feature-1.png',
        html: '/products/ontract/feature-1.html',
        highlight: '[data-gallery-highlight]',
        alt: 'The OnTract overview with the expiring-soon and awaiting-review counts',
      },
      {
        eyebrow: 'AI extraction',
        title: 'Upload a PDF, get the terms that matter',
        description:
          'OnTract reads each contract as it’s uploaded and pulls out the counterparty, dates, renewal type and payment terms. They show up beside the original document so anyone can check them against the source.',
        image: '/products/ontract/feature-2.png',
        html: '/products/ontract/feature-2.html',
        highlight: '[data-gallery-highlight]',
        alt: 'A lease PDF beside the terms the AI extracted from it',
      },
      {
        eyebrow: 'Ask AI',
        title: 'Ask a contract a question, get the clause back',
        description:
          'Every contract has its own assistant that answers from the document’s text and quotes the clause it relied on. Here it finds the Harborview renewal deadline and cites the notice requirement word for word.',
        image: '/products/ontract/feature-3.png',
        html: '/products/ontract/feature-3.html',
        highlight: '[data-gallery-highlight]',
        alt: 'The contract assistant answering with a quoted clause',
      },
    ],
  },
  6: {
    heading: 'Fifty thousand reviews, one clear picture.',
    features: [
      {
        eyebrow: 'Analytics',
        title: 'See how ratings move, and why',
        description:
          'Sentio+ turns 50,000 Google Play reviews into a dashboard of review volume, the rating breakdown, the sentiment split and average rating over time. Low-star reviews are grouped into complaint themes, so the biggest problem is the first thing you see.',
        image: '/products/sentio/feature-1.png',
        html: '/products/sentio/feature-1.html',
        highlight: '[data-gallery-highlight]',
        alt: 'The Sentio+ analytics dashboard with top complaint themes',
      },
      {
        eyebrow: 'Ask Sentio+',
        title: 'Ask your reviews a question in plain English',
        description:
          'A LangGraph agent searches the review collection with its own tools and answers with real counts and a quoted review. It also says what to fix first, and it remembers the conversation for follow-ups.',
        image: '/products/sentio/feature-2.png',
        html: '/products/sentio/feature-2.html',
        highlight: '[data-gallery-highlight]',
        alt: 'Sentio+ answering a question about Google Wallet reviews',
      },
      {
        eyebrow: 'Live view',
        title: 'Your customers and reviews on one globe',
        description:
          'Upload a customer CSV and every row lands on an interactive globe beside the reviews mapped by country. The side panel shows where customers are and how each region rates the app.',
        image: '/products/sentio/feature-3.png',
        alt: 'The live view globe with customers and reviews plotted by country',
      },
    ],
  },
  11: {
    heading: 'Built for the booth, from Sunday to Sunday.',
    features: [
      {
        eyebrow: 'Ask the booth',
        title: 'Sunday-morning answers from your own wiring',
        description:
          'A volunteer describes the problem in plain words and ProdBot matches it to a known pitfall, then walks the signal chain from the source. The answer names the real devices, channels and outputs on that campus.',
        image: '/products/prodbot/feature-1.png',
        html: '/products/prodbot/feature-1.html',
        highlight: '[data-gallery-highlight]',
        alt: 'ProdBot answering a volunteer with its reasoning trace expanded',
      },
      {
        eyebrow: 'Explore the wiring',
        title: 'Every cable on campus, on one map',
        description:
          'The whole campus is drawn as a live graph grouped by system, from stage mics to the PA and in-ears. Hover any device to see its model, location, connections and the pitfalls tied to it.',
        image: '/products/prodbot/feature-2.png',
        html: '/products/prodbot/feature-2.html',
        highlight: '[data-gallery-highlight]',
        alt: 'The campus wiring diagram with a device card open',
      },
      {
        eyebrow: 'Keep it current',
        title: 'Fixes from Sunday become documentation by Monday',
        description:
          'When a volunteer reports a fix in chat, ProdBot drafts it as an update to the matching pitfall An admin approves or rejects it in one click, so the next person gets the answer.',
        image: '/products/prodbot/feature-3.png',
        html: '/products/prodbot/feature-3.html',
        highlight: '[data-gallery-highlight]',
        alt: 'The documentation review queue with a drafted update awaiting approval',
      },
    ],
  },
  14: {
    heading: 'Meet the fighters',
    eyebrow: 'Inside the game',
    widescreen: true,
    features: [
      {
        eyebrow: 'Zuko',
        title: 'Close the gap',
        description: 'Hold U to steer Jet Rush. Tap L twice, then E to throw lightning for half your meter. Fill the bar for a blast of fire that breaks walls.',
        image: '/products/slopbender/lightning.png',
        alt: 'Zuko fires a forked bolt of lightning across the arena.',
      },
      {
        eyebrow: 'Katara',
        title: 'Control the space',
        description: 'Press E with a full meter for Tidal Smash. For half a meter, press K, L, then E to unleash eight arms of water, or use Q + E to cast Octopus directly.',
        image: '/products/slopbender/octopus.png',
        alt: 'Eight curling arms of water fan out around Katara.',
      },
      {
        eyebrow: 'Toph',
        title: 'Stone and steel',
        description: 'Raise Rampart with U, then tap J twice to launch both halves. Q + I spends half a meter on five seconds of steel armor. In armor, press I to roll under a fireball and kick up the floor beneath your opponent.',
        image: '/products/slopbender/rupture.png',
        alt: 'Toph sends stone spikes up on both sides of her under a red eclipse.',
      },
      {
        eyebrow: 'Fight',
        title: 'Face the Cinder Guard',
        description: 'Watch for a raised fist while you dodge incoming fire. Tap J for a projectile or hold J on the ground and release for a charged attack. Officers join the fight in wave three. Clear a wave to recover health.',
        image: '/products/slopbender/raiders.png',
        alt: 'Two armored Cinder Guard troops approach Toph from opposite sides.',
      },
      {
        eyebrow: 'Move list',
        title: 'Watch the timing',
        description: 'Open the guide with Tab and pick a combo. Follow the underline as each key is pressed. Click the preview for a closer look.',
        image: '/products/slopbender/guide.png',
        alt: 'The move guide shows Katara sweeping water around her as she performs Backspin.',
      },
    ],
  },
  13: {
    heading: 'Gallery',
    eyebrow: '',
    widescreen: true,
    features: [
      {
        eyebrow: 'World',
        title: 'Bridges above the clouds',
        description:
          'The high quarry and blossom islands are connected by narrow wooden bridges. Choose the shortest crossing or take the long way around.',
        image: '/products/sovereign-realms/cloudrest.webp',
        alt: 'Wooden bridges connect forested islands above a sea of clouds.',
      },
      {
        eyebrow: 'Heroes',
        title: 'The Lion of Judah',
        description:
          'Ride through the city gates with the guard, then take flight for a view of the battle from above.',
        image: '/products/sovereign-realms/lion-of-judah.webp',
        alt: 'A crowned rider on a winged lion passes beneath a sandstone arch.',
      },
      {
        eyebrow: 'At sea',
        title: 'A duel off the coast',
        description:
          'Two ships trade fire off the coast. Smoke rolls across the water between their hulls.',
        image: '/products/sovereign-realms/naval-battle.webp',
        alt: 'Smoke drifts between two wooden ships flying green and red sails.',
      },
      {
        eyebrow: 'Construction',
        title: 'From farmland to food',
        description:
          'Choose a site and the builders get to work. The progress bar above the farm shows when the new fields will be ready.',
        image: '/products/sovereign-realms/farm-construction.webp',
        alt: 'A farm takes shape beside a watchtower, with the build progress and minimap visible.',
      },
      {
        eyebrow: 'Kingdom',
        title: 'The capital after dark',
        description:
          'Night falls on a fully built capital. Torchlight traces the streets from the outer watchtowers to the troops gathered at the temple.',
        image: '/products/sovereign-realms/capital-at-night.webp',
        alt: 'A torchlit formation stands beside a temple surrounded by houses, farms and towers.',
      },
      {
        eyebrow: 'Cavalry',
        title: 'Ride out as the king',
        description:
          'Drop down from the map and ride through the gates on horseback. The low camera brings the city walls into view.',
        image: '/products/sovereign-realms/mounted-king.webp',
        alt: 'The king rides a chestnut horse past a desert fortress gate.',
      },
      {
        eyebrow: 'Command',
        title: 'Direct the advance',
        description:
          'Select a formation and give it orders from above. The command panel stays open while the troops move across the field.',
        image: '/products/sovereign-realms/army-orders.webp',
        alt: 'Selected troops advance toward a red formation with the command panel and minimap open.',
      },
      {
        eyebrow: 'First person',
        title: 'Inside the ranks',
        description:
          'Take control of one soldier as the lines meet. The same troops you commanded from above are now fighting at your side.',
        image: '/products/sovereign-realms/front-line.webp',
        alt: 'A first-person view between green and red ranks as the armies clash beneath a mountain.',
      },
      {
        eyebrow: 'Siege',
        title: 'The last line of defense',
        description:
          'The fight spills into the streets. Troops crowd the space between the watchtower and the temple as its walls begin to split.',
        image: '/products/sovereign-realms/temple-siege.webp',
        alt: 'Soldiers surround a stone temple as its roof and walls break apart.',
      },
    ],
  },
};
