/**
 * Content for the Oviedo service landing pages rendered by src/pages/ServicePage.jsx.
 *
 * Prices are never written here: `priceGroups` point at categories/services in the
 * NailPOS menu (src/hooks/useNailposMenu.js; baked copy in src/data/nailposMenu.json)
 * and the page reads the numbers from it. Names missing from the menu are not rendered.
 * `inSalonOnly: true` on a group marks every item in it as an in-salon add-on.
 * The visible FAQ text is also used verbatim for the FAQPage JSON-LD.
 */
import ROUTES from '../constants/routes';

export const BOOKING_FAQ_ANSWER =
  'You can book online any time or call (321) 444-6297; walk-ins are welcome when a technician is available.';

export const LOCATION_ANSWER =
  'Casabella Nails & Spa is located in the Clayton Crossing shopping center at 2871 Clayton Crossing Way #1033, Oviedo, FL 32765, near SR 426 and SR 417.';

export const BOOKING_PARAGRAPH =
  'Casabella Nails & Spa is at 2871 Clayton Crossing Way #1033, Oviedo, FL 32765, in the Clayton Crossing shopping center near SR 426 and SR 417. You can book online any time or call (321) 444-6297, and walk-ins are welcome when a technician is available.';

export const PRICE_NOTE =
  'Prices are starting prices from our salon menu, the same menu used for online booking, and can vary with length, design and add-ons.';

const servicePages = [
  {
    key: 'pedicure',
    path: ROUTES.pedicure,
    navLabel: 'Pedicures',
    linkText: 'Pedicures in Oviedo',
    cardText: 'Classic to spa pedicures, kids pedicures and mani + pedi combos.',
    title: 'Pedicure in Oviedo, FL',
    metaDescription:
      'Book a pedicure in Oviedo, FL at Casabella Nails & Spa. Classic, deluxe, collagen, organic and golden pedicures, kids pedicures and mani-pedi combos.',
    h1: 'Pedicures in Oviedo, FL',
    serviceType: 'Pedicure',
    schemaName: 'Pedicure',
    intro: [
      'A pedicure is a care appointment for your feet and toenails: a warm soak, nail trimming and shaping, cuticle care, smoothing of rough skin, a relaxing massage and a polish finish. At Casabella Nails & Spa you can choose a quick classic pedicure or a more involved spa pedicure, and you can finish with gel polish if you like a glossy color that is cured under a lamp.',
    ],
    sections: [
      {
        heading: 'What happens during a pedicure',
        paragraphs: [
          'Your technician starts with a warm foot soak to soften skin and nails. Next comes trimming, shaping and gentle cuticle care, followed by smoothing heels and other rough areas. Higher pedicure tiers add extra exfoliation and moisturizing steps before a massage of the feet and lower legs. The appointment finishes with your choice of regular polish or gel polish. Tell your technician if you have sensitive skin, ticklish feet or prefer lighter pressure during the massage.',
        ],
      },
      {
        heading: 'Choosing between pedicure options',
        paragraphs: [
          'The Classic Pedicure covers the essentials and suits regular upkeep. The Deluxe Pedicure adds more time for exfoliation and relaxation. The Collagen, Organic and Golden Pedicures are fuller spa experiences with additional treatment steps, which is why they take longer and start at a higher price. If you want fingers and toes done in one visit, a mani + pedi combo pairs a pedicure with a classic or gel manicure. Kids pedicures are on the menu for younger guests, too. The Premium and Hurricane Pedicures are offered in the salon; ask for them at your visit.',
        ],
      },
      {
        heading: 'Before and after your pedicure',
        list: [
          'Skip shaving your legs right before your visit so freshly shaved skin is not irritated during the soak and scrub.',
          'Wear open-toe sandals or bring a pair if you are getting regular polish, so the color does not smudge on the way home.',
          'Gel polish is cured before you leave, so closed shoes are fine after a gel pedicure.',
          'Moisturize your feet daily and keep toenails trimmed straight across between visits.',
          'Let us know about cuts, irritation or foot conditions before the service; some issues are better checked by a doctor first.',
        ],
      },
      {
        heading: 'Who a pedicure suits',
        paragraphs: [
          'Pedicures are a good fit for anyone who wants neat toenails and softer feet, whether you are getting ready for sandal season, an event or simply want some quiet time to relax. Many guests make a pedicure part of their regular routine, and kids pedicures make it easy to bring younger family members along.',
        ],
      },
    ],
    priceGroups: [
      { category: 'Pedicure' },
      { category: 'Kids', services: ['Kids Pedicure', 'Kids Gel Pedicure'], heading: 'Kids Pedicures' },
      { category: 'Mani + Pedi Combos' },
      { category: 'Pedicure Add-Ons', inSalonOnly: true },
    ],
    faqs: [
      {
        question: 'Where can I get a pedicure in Oviedo, FL?',
        answer: LOCATION_ANSWER,
      },
      {
        question: 'Do I need an appointment for a pedicure, or do you take walk-ins?',
        answer: BOOKING_FAQ_ANSWER,
      },
      {
        question: 'What is the difference between the pedicure options?',
        answer:
          'Every pedicure includes the core steps: soak, nail and cuticle care, smoothing, massage and polish. Moving from Classic to Deluxe, Collagen, Organic or Golden adds more time and extra spa treatment steps. Starting prices for each option are listed on this page.',
      },
      {
        question: 'Can I get gel polish on my toes?',
        answer:
          'Yes. Gel polish can be added to a pedicure, and younger guests can book the Kids Gel Pedicure. Gel is cured under a lamp, so it is dry before you leave.',
      },
      {
        question: 'Can I book a manicure and pedicure together?',
        answer:
          'Yes. Our Mani + Pedi Combos pair a pedicure with a classic or gel manicure in one appointment, and you can book them online.',
      },
    ],
  },
  {
    key: 'manicure',
    path: ROUTES.manicure,
    navLabel: 'Manicures',
    linkText: 'Manicures in Oviedo',
    cardText: 'Classic and gel manicures for natural nails, plus kids manicures.',
    title: 'Manicure in Oviedo, FL',
    metaDescription:
      'Manicures in Oviedo, FL at Casabella Nails & Spa: classic and gel manicures, kids manicures and mani-pedi combos. See starting prices and book online.',
    h1: 'Manicures in Oviedo, FL',
    serviceType: 'Manicure',
    schemaName: 'Manicure',
    intro: [
      'A manicure keeps your natural nails tidy and polished. It covers shaping, cuticle care, hand care and a color of your choice, and it is the simplest way to keep your hands looking cared for. At Casabella Nails & Spa you can choose a classic manicure with regular polish or a gel manicure with polish that is cured under a lamp.',
    ],
    sections: [
      {
        heading: 'What happens during a manicure',
        paragraphs: [
          'Your technician removes any old polish, then trims and files your nails to the length and shape you want, such as square, round or oval. Cuticles are softened and neatened, and your hands are moisturized with a short massage. After a light buff and prep step, color goes on in thin coats and is sealed with a top coat. For a gel manicure, each coat is cured under a lamp, so your nails are dry before you leave the chair.',
        ],
      },
      {
        heading: 'Classic or gel manicure?',
        paragraphs: [
          'A classic manicure uses regular polish, which is easy to remove at home and works well if you like to change colors often. A gel manicure starts at a slightly higher price and takes a little longer, but it is fully dry when you leave and has a glossy finish. Gel needs to be soaked off properly, so it is best removed at the salon rather than peeled. If you also want your toes done, a mani + pedi combo books both services together, and kids manicures and kids gel manicures are available for younger guests.',
        ],
      },
      {
        heading: 'Tips for your manicure',
        list: [
          'Bring a few color ideas or photos; your technician can help you choose a shade that suits your style.',
          'With regular polish, give it extra time to set before digging in a bag or handling keys.',
          'Apply cuticle oil and hand cream daily to keep skin and cuticles comfortable.',
          'Avoid picking or peeling polish, which can lift layers of the natural nail with it.',
          'Wear gloves for cleaning and dishwashing to protect your nails and skin.',
        ],
      },
      {
        heading: 'Who a manicure suits',
        paragraphs: [
          'Manicures suit anyone who prefers natural nails without extensions, from busy professionals to students and kids. They are also a nice choice between enhancement sets, when you want your natural nails to look simple and well kept.',
        ],
      },
    ],
    priceGroups: [
      { category: 'Manicure' },
      { category: 'Kids', services: ['Kids Manicure', 'Kids Gel Manicure'], heading: 'Kids Manicures' },
      { category: 'Mani + Pedi Combos' },
    ],
    faqs: [
      {
        question: 'Where can I get a manicure in Oviedo, FL?',
        answer: LOCATION_ANSWER,
      },
      {
        question: 'Do I need an appointment for a manicure, or do you take walk-ins?',
        answer: BOOKING_FAQ_ANSWER,
      },
      {
        question: 'What is the difference between a classic and a gel manicure?',
        answer:
          'A classic manicure finishes with regular polish that air-dries. A gel manicure uses gel polish cured under a lamp, so it is dry when you leave and has a glossy finish. Gel should be soaked off at the salon rather than peeled.',
      },
      {
        question: 'Do you offer manicures for kids?',
        answer:
          'Yes. The Kids Manicure and Kids Gel Manicure are on our online booking menu, and their starting prices are listed on this page.',
      },
      {
        question: 'Can I add nail art to my manicure?',
        answer:
          'Yes. Ask your technician about options such as French tips, chrome or cat eye finishes. Design work is priced by detail, so the final price can be higher than the starting price.',
      },
    ],
  },
  {
    key: 'gel',
    path: ROUTES.gelNails,
    navLabel: 'Gel Nails & Gel-X',
    linkText: 'Gel nails in Oviedo',
    cardText: 'Gel manicures, builder gel sets and fills, and Gel-X extensions.',
    title: 'Gel Nails & Gel-X in Oviedo, FL',
    metaDescription:
      'Gel nails in Oviedo, FL at Casabella Nails & Spa: gel manicures, builder gel sets and fills, and Gel-X extensions. See starting prices and book online.',
    h1: 'Gel Nails and Gel-X in Oviedo, FL',
    serviceType: 'Gel nails',
    schemaName: 'Gel Nails, Builder Gel and Gel-X',
    intro: [
      'Gel nails is a broad term for services that use gel products cured under a lamp. At Casabella Nails & Spa that includes gel manicures on your natural nails, builder gel for added structure, and Gel-X, a soft gel extension system that adds length. This page explains how they differ so you can book the one that fits what you want.',
    ],
    sections: [
      {
        heading: 'Gel manicure, builder gel and Gel-X compared',
        paragraphs: [
          'A gel manicure is a manicure finished with gel polish instead of regular polish. It adds color and shine to your natural nails without adding thickness or length.',
          'Builder gel is a thicker gel that is shaped over your natural nail to add structure and a smooth, even surface. It is a popular choice if your nails bend or peel easily and you want to grow them out with some support, and it can also be used to add a little length. Builder gel sets are maintained with fills as your nails grow out.',
          'Gel-X uses pre-shaped soft gel tips that cover the whole nail and are bonded with gel. It is a quick way to add length and a chosen shape, such as almond or coffin, with a lightweight feel.',
        ],
      },
      {
        heading: 'What to expect at your appointment',
        paragraphs: [
          'Every gel service starts with prep: shaping, cuticle care and lightly buffing the surface so the product adheres. For builder gel, the technician applies and sculpts the gel, cures it, then files and refines the shape. For Gel-X, a tip is sized to each nail, bonded, cured and shaped. Color, French tips or designs go on last and are cured layer by layer.',
        ],
      },
      {
        heading: 'Caring for gel nails',
        list: [
          'Use cuticle oil daily to keep the skin around your nails healthy.',
          'Do not peel or pry off gel products; book a removal so the gel is taken off gently and your natural nails are protected.',
          'Avoid using your nails as tools to open cans or scrape labels.',
          'Book a fill or a fresh set as your nails grow out, and let us know if anything lifts.',
        ],
      },
      {
        heading: 'Which gel option is right for you?',
        paragraphs: [
          'Choose a gel manicure if you like your natural length and want a glossy color. Choose builder gel if you want added structure on your natural nails or a little extra length. Choose Gel-X if you want noticeable length and shape in one visit. Kids can book the Kids Gel Manicure or Kids Gel Polish for hands. Not sure? Your technician can look at your nails and recommend an option.',
        ],
      },
    ],
    priceGroups: [
      { category: 'Manicure', services: ['Gel Manicure'], heading: 'Gel Manicure' },
      { category: 'Builder Gel', heading: 'Builder Gel & Gel-X' },
      { category: 'Kids', services: ['Kids Gel Manicure', 'Kids Gel Polish - Hands'], heading: 'Kids Gel' },
    ],
    faqs: [
      {
        question: 'Where can I get gel nails or Gel-X in Oviedo, FL?',
        answer: LOCATION_ANSWER,
      },
      {
        question: 'Do I need an appointment for gel nails, or do you take walk-ins?',
        answer: BOOKING_FAQ_ANSWER,
      },
      {
        question: 'What is the difference between builder gel and Gel-X?',
        answer:
          'Builder gel is sculpted over your natural nail to add structure and can add a little length. Gel-X uses pre-shaped soft gel tips that cover the full nail to add length and shape quickly. Both are cured under a lamp.',
      },
      {
        question: 'How are gel nails removed?',
        answer:
          'Gel products should be removed by a technician, usually by filing down the top layer and soaking off the rest. Peeling gel off at home can damage the natural nail.',
      },
      {
        question: 'Do you offer gel services for kids?',
        answer:
          'Yes. The Kids Gel Manicure and Kids Gel Polish - Hands are on our online booking menu, and their starting prices are listed on this page.',
      },
    ],
  },
  {
    key: 'acrylic',
    path: ROUTES.acrylicNails,
    navLabel: 'Acrylic Nails',
    linkText: 'Acrylic nails in Oviedo',
    cardText: 'Acrylic full sets, fills, gel-finished acrylics and acrylic ombre.',
    title: 'Acrylic Nails in Oviedo, FL',
    metaDescription:
      'Acrylic nails in Oviedo, FL at Casabella Nails & Spa: full sets, fills, acrylics with gel polish and acrylic ombre. See starting prices and book online.',
    h1: 'Acrylic Nails in Oviedo, FL',
    serviceType: 'Acrylic nails',
    schemaName: 'Acrylic Nails',
    intro: [
      'Acrylic nails are enhancements made by combining a liquid and a powder into a soft bead that the technician shapes over your natural nail, often with a tip for added length. Acrylics are a popular choice when you want a specific length and shape, such as square, coffin, almond or stiletto, and a firm surface for polish or nail art.',
    ],
    sections: [
      {
        heading: 'What happens during an acrylic appointment',
        paragraphs: [
          'For a full set, your technician preps your natural nails, applies tips if you want extra length, then builds and shapes the acrylic. Once it hardens, the nails are filed to your chosen shape and finished with regular polish, gel polish or a design. A fill is the follow-up service: as your natural nails grow, a gap appears near the cuticle, and the technician files down the existing product and fills that area so the set looks balanced again.',
        ],
      },
      {
        heading: 'Choosing your acrylic service',
        paragraphs: [
          'The Acrylic Full Set is the starting point for a new set. Choose Acrylic Full Set w/ Gel if you want a gel polish finish that is cured before you leave. Existing sets are maintained with an Acrylic Fill In or Acrylic Fill w/ Gel. Acrylic Ombre blends two colors into a soft gradient. Extra length, special shapes and designs can change the final price, so mention them when you book.',
        ],
      },
      {
        heading: 'Before and after your appointment',
        list: [
          'Arrive with clean nails and skip hand lotion that day so the product adheres well.',
          'Bring photos of the length, shape and color you have in mind.',
          'Apply cuticle oil daily and wear gloves for cleaning and dishwashing.',
          'Avoid using your nails as tools and do not pick at the edges.',
          'Fills are usually booked as your nails grow out. If a nail lifts or breaks, book a repair rather than gluing it at home.',
          'When you are ready for a change, have acrylics removed at the salon instead of pulling them off.',
        ],
      },
      {
        heading: 'Who acrylic nails suit',
        paragraphs: [
          'Acrylics suit guests who want added length, a defined shape or a firm base for detailed nail art, as well as anyone whose natural nails are short and slow to grow. If you prefer a lighter feel, compare acrylics with builder gel, Gel-X or dip powder, each covered on its own page.',
        ],
      },
    ],
    priceGroups: [{ category: 'Acrylic' }],
    faqs: [
      {
        question: 'Where can I get acrylic nails in Oviedo, FL?',
        answer: LOCATION_ANSWER,
      },
      {
        question: 'Do I need an appointment for acrylic nails, or do you take walk-ins?',
        answer: BOOKING_FAQ_ANSWER,
      },
      {
        question: 'What is the difference between a full set and a fill?',
        answer:
          'A full set creates new acrylic nails from scratch. A fill maintains an existing set by filling in the new growth near the cuticle and rebalancing the nail.',
      },
      {
        question: 'Can I get gel polish on acrylic nails?',
        answer:
          'Yes. Acrylic Full Set w/ Gel and Acrylic Fill w/ Gel include a gel polish finish that is cured under a lamp before you leave.',
      },
      {
        question: 'How should acrylic nails be removed?',
        answer:
          'Have them removed at the salon. The technician files down the product and soaks off the rest, which is much gentler on your natural nails than picking, prying or pulling them off at home.',
      },
    ],
  },
  {
    key: 'dip',
    path: ROUTES.dipPowderNails,
    navLabel: 'Dip Powder Nails',
    linkText: 'Dip powder nails in Oviedo',
    cardText: 'Dip color and dip French on natural nails, applied without a lamp.',
    title: 'Dip Powder Nails in Oviedo, FL',
    metaDescription:
      'Dip powder nails in Oviedo, FL at Casabella Nails & Spa: Dip Color and Dip French on natural nails. See starting prices, read FAQs and book online.',
    h1: 'Dip Powder Nails in Oviedo, FL',
    serviceType: 'Dip powder nails',
    schemaName: 'Dip Powder Nails',
    intro: [
      'Dip powder nails, often just called dip, use colored powder layered over a bonding base to coat your natural nails. The result is a smooth, even color sealed with a glossy top coat, and no curing lamp is needed. At Casabella Nails & Spa you can choose a solid Dip Color or a Dip French finish.',
    ],
    sections: [
      {
        heading: 'What happens during a dip powder appointment',
        paragraphs: [
          'Your technician shapes your nails, tidies the cuticles and lightly buffs the nail surface. A base liquid is brushed on, then the nail is dipped in or dusted with the powder. This is repeated to build even color before an activator hardens the layers. The nails are then filed smooth, shaped again and sealed with a top coat. For a Dip French, a white tip is created with powder over a soft base color.',
        ],
      },
      {
        heading: 'Dip powder or gel polish?',
        paragraphs: [
          'Dip and gel polish can look similar once finished. Dip powder is applied in a few layers that set without a lamp and adds a little more thickness, which some guests like for extra structure on natural nails. Gel polish is thinner and more flexible, and it is cured under a lamp. If you want added length, compare acrylic nails or Gel-X instead. Your technician can help you decide based on your nails and the look you want.',
        ],
      },
      {
        heading: 'Care tips for dip nails',
        list: [
          'Arrive with clean, dry nails and skip hand lotion that day.',
          'Use cuticle oil daily to keep skin and nails moisturized.',
          'Wear gloves when cleaning and avoid using your nails to pry or scrape.',
          'Do not peel dip off; book a removal so the product is filed down and soaked off gently.',
        ],
      },
      {
        heading: 'Who dip powder suits',
        paragraphs: [
          'Dip is a good match if you want color on your natural nails, like a slightly thicker finish than gel polish and prefer a lamp-free application. It works for classic solid shades as well as a clean French look for work, weddings or everyday wear.',
        ],
      },
    ],
    priceGroups: [{ category: 'Dipping', heading: 'Dip Powder' }],
    faqs: [
      {
        question: 'Where can I get dip powder nails in Oviedo, FL?',
        answer: LOCATION_ANSWER,
      },
      {
        question: 'Do I need an appointment for dip powder nails, or do you take walk-ins?',
        answer: BOOKING_FAQ_ANSWER,
      },
      {
        question: 'Does dip powder need a UV or LED lamp?',
        answer: 'No. Dip powder layers harden with an activator liquid, so no curing lamp is needed.',
      },
      {
        question: 'What is the difference between Dip Color and Dip French?',
        answer:
          'Dip Color is a single shade across the whole nail. Dip French creates a white tip over a soft base for a classic French look. Starting prices for both are listed on this page.',
      },
      {
        question: 'How is dip powder removed?',
        answer:
          'Dip should be removed at the salon. The top layers are filed down and the rest is soaked off so your natural nails are not peeled or damaged.',
      },
    ],
  },
];

export default servicePages;
