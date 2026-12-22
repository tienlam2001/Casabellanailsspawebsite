/**
 * Content for the Oviedo service landing pages rendered by src/pages/ServicePage.jsx.
 *
 * Prices are never written here: `priceGroups` point at categories/services in the
 * NailPOS menu (src/hooks/useNailposMenu.js; baked copy in src/data/nailposMenu.json)
 * and the page reads the numbers from it. Names missing from the menu are not rendered.
 * `inSalonOnly: true` on a group marks every item in it as an in-salon add-on.
 * The visible FAQ text is also used verbatim for the FAQPage JSON-LD.
 *
 * Rich text: a paragraph, list item or step can be a string, an array of parts
 * (strings, `link(to, text)` for internal links, `{ href, text }` for external links),
 * or a function `({ menu, hours }) => string | parts` for copy that quotes NailPOS
 * durations or the live hours. FAQ answers must resolve to plain strings.
 */
import ROUTES from '../constants/routes';
import { findService, getCategory } from '../utils/nailposMenu';

export const BOOKING_FAQ_ANSWER =
  'You can book online any time or call (321) 444-6297; walk-ins are welcome when a technician is available.';

export const LOCATION_ANSWER =
  'Casabella Nails & Spa is located in the Clayton Crossing shopping center at 2871 Clayton Crossing Way #1033, Oviedo, FL 32765, near SR 426 and SR 417.';

export const BOOKING_PARAGRAPH =
  'Casabella Nails & Spa is at 2871 Clayton Crossing Way #1033, Oviedo, FL 32765, in the Clayton Crossing shopping center near SR 426 and SR 417. You can book online any time or call (321) 444-6297, and walk-ins are welcome when a technician is available.';

export const PRICE_NOTE =
  'Prices are starting prices from our salon menu, the same menu used for online booking, and can vary with length, design and add-ons.';

export const SALON_ADDRESS = '2871 Clayton Crossing Way #1033, Oviedo, FL 32765';
// Same Google Maps directions link as the site header (src/components/DirectionsHeader.jsx).
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SALON_ADDRESS)}`;

export const LOCATION_PARAGRAPH =
  'Casabella Nails & Spa is at 2871 Clayton Crossing Way #1033, Oviedo, FL 32765, inside the Clayton Crossing shopping center near SR 426 and SR 417. The shopping center has parking. Use Get Directions to open turn-by-turn directions in Google Maps, or call (321) 444-6297 if you need help finding us.';

// Same list as the Services page CTA.
export const AREAS_SERVED_TEXT =
  'Oviedo, Winter Springs, Chuluota, Geneva, Orlando and nearby Seminole County communities';

const DIRECTIONS_FAQ_ANSWER =
  'We are in the Clayton Crossing shopping center near SR 426 and SR 417, and the shopping center has parking. Use the Get Directions link on this page to open directions in Google Maps, or call (321) 444-6297 if you need help finding us.';

export const link = (to, text) => ({ to, text });

/** Approximate minutes for a NailPOS service, or null if it is not on the menu. */
const minutesOf = (menu, name) => findService(menu, name)?.durationMinutes || null;

/** "the Classic Pedicure is about 30 minutes, the Deluxe Pedicure about 45 minutes and ..." */
const durationList = (menu, names) => {
  const parts = names
    .map((name) => [name, minutesOf(menu, name)])
    .filter(([, minutes]) => minutes)
    .map(([name, minutes], index) => `the ${name} ${index === 0 ? 'is ' : ''}about ${minutes} minutes`);
  if (parts.length < 2) return parts.join('');
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
};

/** "about 60 to 90 minutes" across a NailPOS category, or '' if it has no durations. */
const categoryDurationRange = (menu, category) => {
  const minutes = (getCategory(menu, category)?.services || [])
    .map((service) => service.durationMinutes)
    .filter(Boolean);
  if (!minutes.length) return '';
  const low = Math.min(...minutes);
  const high = Math.max(...minutes);
  return low === high ? `about ${low} minutes` : `about ${low} to ${high} minutes`;
};

const named = (menu, name) => {
  const minutes = minutesOf(menu, name);
  return minutes ? `${name} (about ${minutes} minutes)` : name;
};

const combosDuration = (menu) => {
  const range = categoryDurationRange(menu, 'Mani + Pedi Combos');
  return range ? ` Combos take ${range}, depending on the pedicure and manicure you choose.` : '';
};

/** "Mon 11:00a – 7:00p, Tue–Fri 9:30a – 7:00p, ..." from the same rows the hours list renders. */
const hoursAnswer = ({ hourRows = [], hours = {} }) => {
  const list = hourRows.map((row) => `${row.label} ${row.value}`).join(', ');
  const note = hours.note ? ` ${hours.note}` : '';
  return `Our hours are ${list}.${note} You can book online any time, even when the salon is closed.`;
};

const servicePages = [
  {
    key: 'pedicure',
    path: ROUTES.pedicure,
    navLabel: 'Pedicures',
    linkText: 'Pedicures in Oviedo',
    cardText: 'Classic to spa pedicures, kids pedicures and mani + pedi combos.',
    title: 'Pedicure Oviedo, FL',
    metaDescription:
      'Book a pedicure in Oviedo, FL at Casabella Nails & Spa. Classic, deluxe, collagen, organic and golden pedicures, kids pedicures and mani-pedi combos.',
    h1: 'Pedicure in Oviedo, FL',
    serviceType: 'Pedicure',
    schemaName: 'Pedicure',
    priceTitle: 'Pedicure prices',
    faqTitle: 'Pedicure questions',
    localDetails: true,
    intro: [
      'Casabella Nails & Spa offers classic and spa pedicures, gel polish for toes, kids pedicures and mani + pedi combos in Oviedo, FL. We are at 2871 Clayton Crossing Way #1033 in the Clayton Crossing shopping center, near SR 426 and SR 417. Book online any time, call (321) 444-6297 or walk in when a technician is available.',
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
        heading: 'Compare pedicure options',
        paragraphs: [
          'Every pedicure on our menu covers the core steps: a soak, nail and cuticle care, smoothing, a massage and polish. Moving up from the Classic adds time and extra treatment steps. The details below come from the same salon menu used for online booking, and times are approximate.',
        ],
        compare: [
          { service: 'Classic Pedicure', text: 'Covers the essentials and suits regular upkeep.' },
          {
            service: 'Deluxe Pedicure',
            text: 'A step up from the Classic when you want more exfoliation, moisture and relaxation.',
          },
          {
            service: 'Organic Pedicure',
            text: 'A fuller spa pedicure made with organic products for a fresh feel.',
          },
          {
            service: 'Collagen Pedicure',
            text: 'A fuller spa pedicure built around a moisturizing collagen treatment.',
          },
          {
            service: 'Golden Pedicure',
            text: 'Our golden spa treatment, for when you want plenty of time to relax.',
          },
          {
            service: 'Premium Pedicure',
            text: 'Offered in the salon rather than online; ask for it at your visit.',
          },
          {
            service: 'Hurricane Pedicure',
            text: 'Offered in the salon rather than online; ask your technician what it includes at your visit.',
          },
        ],
        closing: [
          'Not sure which one to choose? Tell your technician how your feet feel and how much time you have, and they can suggest an option. Starting prices for each pedicure are in the price table on this page.',
        ],
      },
      {
        heading: 'Gel pedicure: gel polish on your toes',
        paragraphs: [
          'A pedicure can be finished with gel polish instead of regular polish. Gel goes on in thin coats and each coat is cured under a lamp, so your toes are dry before you leave and you can slip closed shoes back on right away. The finish is smooth and glossy.',
          'Gel on toes is added in the salon with the Pedi Gel Polish add-on, so mention it to your technician at your visit; it is listed with the in-salon pedicure add-ons in the price table on this page. Younger guests can book the Kids Gel Pedicure online.',
          'When you are ready for a new color, have gel removed at the salon. Gel should be soaked off rather than peeled, which is gentler on the natural nail. Other in-salon pedicure add-ons include paraffin, hot stone, extra massage time and callus removal.',
        ],
      },
      {
        heading: 'Kids pedicures',
        paragraphs: [
          ({ menu }) =>
            `Kids pedicures give younger guests clean, tidy toes and a fun color in a shorter appointment. The ${named(menu, 'Kids Pedicure')} and ${named(menu, 'Kids Gel Pedicure')} are on our online booking menu, and a Kids Polish Change for feet is available too.`,
          'If you are booking for yourself and a child, mention it when you book or call so we can plan your visit.',
        ],
      },
      {
        heading: 'Mani + pedi combos',
        paragraphs: [
          ({ menu }) => [
            `Want hands and feet done in one visit? Our Mani + Pedi Combos pair a Classic, Deluxe, Organic, Collagen or Golden Pedicure with a classic or gel manicure, and they can be booked online. Combos with the Premium or Hurricane Pedicure are offered in the salon.${combosDuration(menu)} To learn more about the hand side of the appointment, read our guide to getting a `,
            link(ROUTES.manicure, 'manicure in Oviedo'),
            '.',
          ],
        ],
      },
      {
        heading: 'What to expect at your visit',
        steps: [
          'Book online, call (321) 444-6297 or walk in when a technician is available.',
          'When you arrive, choose your polish color and let us know about any in-salon add-ons, such as gel polish on your toes.',
          'Settle into a pedicure chair for a warm foot soak.',
          'Your technician trims and shapes your nails, tidies the cuticles and smooths rough skin.',
          'Depending on the pedicure you chose, a scrub, mask, hot towels and a massage follow.',
          'Regular polish or gel polish finishes the service. Gel is cured under a lamp; regular polish needs a little time to dry, so open-toe shoes help.',
        ],
        images: [
          {
            key: 'pedicureArea',
            alt: 'Pedicure area inside Casabella Nails & Spa in Oviedo, FL, with pedicure chairs along both sides of the salon',
            caption: 'Pedicure chairs line both sides of our Oviedo salon.',
          },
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
    areasText: [
      `Guests visit us for a pedicure from ${AREAS_SERVED_TEXT}. If you are coming from Winter Springs, Chuluota, Geneva or Orlando, the salon is near SR 426 and SR 417 in the Clayton Crossing shopping center.`,
    ],
    priceGroups: [
      { category: 'Pedicure' },
      {
        category: 'Kids',
        services: ['Kids Pedicure', 'Kids Gel Pedicure', 'Kids Polish Change - Feet'],
        heading: 'Kids Pedicures',
      },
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
          'Every pedicure includes the core steps: soak, nail and cuticle care, smoothing, massage and polish. Moving from Classic to Deluxe, Organic, Collagen or Golden adds more time and extra spa treatment steps. The Premium and Hurricane Pedicures are offered in the salon. Starting prices for each option are listed on this page.',
      },
      {
        question: 'Can I get gel polish on my toes?',
        answer:
          'Yes. Gel polish can be added to a pedicure in the salon with the Pedi Gel Polish add-on; just ask your technician at your visit. Younger guests can book the Kids Gel Pedicure online. Gel is cured under a lamp, so it is dry before you leave.',
      },
      {
        question: 'How long does a pedicure take?',
        answer: ({ menu }) =>
          `Times from our menu are approximate: ${durationList(menu, [
            'Classic Pedicure',
            'Deluxe Pedicure',
            'Organic Pedicure',
            'Collagen Pedicure',
            'Golden Pedicure',
          ])}.${combosDuration(menu)} Add-ons can add a little time.`,
      },
      {
        question: 'Do you offer pedicures for kids?',
        answer:
          'Yes. The Kids Pedicure and Kids Gel Pedicure are on our online booking menu, and a Kids Polish Change for feet is available too. Their starting prices are listed on this page.',
      },
      {
        question: 'Can I book a manicure and pedicure together?',
        answer: ({ menu }) =>
          `Yes. Our Mani + Pedi Combos pair a pedicure with a classic or gel manicure in one appointment, and you can book them online.${combosDuration(menu)}`,
      },
      {
        question: 'What should I do before my pedicure?',
        answer:
          'Skip shaving your legs right before your visit, and wear or bring open-toe sandals if you are getting regular polish. Let your technician know about cuts, irritation or foot conditions before the service starts.',
      },
      {
        question: 'What are your hours?',
        answer: hoursAnswer,
      },
      {
        question: 'How do I get to the salon, and is there parking?',
        answer: DIRECTIONS_FAQ_ANSWER,
      },
    ],
  },
  {
    key: 'manicure',
    path: ROUTES.manicure,
    navLabel: 'Manicures',
    linkText: 'Manicures in Oviedo',
    cardText: 'Classic and gel manicures for natural nails, plus kids manicures.',
    title: 'Manicure Oviedo, FL',
    metaDescription:
      'Manicures in Oviedo, FL at Casabella Nails & Spa: classic and gel manicures, kids manicures and mani-pedi combos. See starting prices and book online.',
    h1: 'Manicure in Oviedo, FL',
    serviceType: 'Manicure',
    schemaName: 'Manicure',
    priceTitle: 'Manicure prices',
    faqTitle: 'Manicure questions',
    localDetails: true,
    intro: [
      'Casabella Nails & Spa offers classic and gel manicures, kids manicures, in-salon nail art and mani + pedi combos in Oviedo, FL. Find us at 2871 Clayton Crossing Way #1033 in the Clayton Crossing shopping center, near SR 426 and SR 417. Book online any time, call (321) 444-6297 or walk in when a technician is available.',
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
        heading: 'Classic vs gel manicure',
        paragraphs: [
          'Both manicures start with the same shaping, cuticle care and hand care. The difference is the polish, and the few extra minutes gel takes to cure. Times below are approximate and come from the same salon menu used for online booking.',
        ],
        compare: [
          {
            service: 'Classic Manicure',
            text: 'Finished with regular polish that air-dries. It is easy to remove at home, which works well if you like to change colors often. Give it extra time to set before you dig in a bag or handle keys.',
          },
          {
            service: 'Gel Manicure',
            text: 'Finished with gel polish that is cured under a lamp, so your nails are fully dry when you leave and have a glossy finish. It starts at a slightly higher price than a classic manicure. Gel needs to be soaked off properly, so it is best removed at the salon rather than peeled.',
          },
        ],
        closing: ['Starting prices for both are in the price table on this page.'],
      },
      {
        heading: 'Builder gel, Gel-X, dip and acrylic: related options',
        paragraphs: [
          [
            'A manicure adds color to your natural nails without adding length or thickness. If you want more structure or length, there are related services. Builder gel is shaped over the natural nail for added structure, and Gel-X uses soft gel tips to add length; both are explained in our guide to ',
            link(ROUTES.gelNails, 'gel nails and Gel-X in Oviedo'),
            '.',
          ],
          [
            'Dip powder layers colored powder over your natural nails without a curing lamp; see ',
            link(ROUTES.dipPowderNails, 'dip powder nails in Oviedo'),
            '. For added length and a firm base for nail art, compare ',
            link(ROUTES.acrylicNails, 'acrylic nails in Oviedo'),
            '. Your technician can help you choose at your visit.',
          ],
        ],
      },
      {
        heading: 'Nail art add-ons',
        paragraphs: [
          'Any manicure can be personalized with nail art in the salon. Add-ons include a French tip, chrome, cat eye, airbrush ombre, nail design and custom design, plus a buff shine for bare nails. These are added at your visit rather than booked online, so tell your technician what you have in mind; a photo helps.',
          'Design work is priced by detail, so the final price can be higher than the starting price. Starting prices for these in-salon add-ons are in the price table on this page.',
        ],
        images: [
          {
            key: 'nailArtShort',
            alt: 'Short rounded nails with hand-painted smiley face, sun, flame and checkerboard nail art',
          },
          {
            key: 'nailArtFrench',
            alt: 'Long square nails with pink French tips and hand-painted white flower nail art',
          },
        ],
      },
      {
        heading: 'Kids manicures',
        paragraphs: [
          ({ menu }) =>
            `Kids manicures give younger guests neat nails and a fun color in a short appointment. The ${named(menu, 'Kids Manicure')} and ${named(menu, 'Kids Gel Manicure')} are on our online booking menu, along with a Kids Polish Change and Kids Gel Polish for hands.`,
          'If you are booking for yourself and a child, mention it when you book or call so we can plan your visit.',
        ],
      },
      {
        heading: 'Mani + pedi combos',
        paragraphs: [
          ({ menu }) => [
            `Our Mani + Pedi Combos pair a classic or gel manicure with a pedicure in one appointment. Combos with the Classic, Deluxe, Organic, Collagen or Golden Pedicure can be booked online, and combos with the Premium or Hurricane Pedicure are offered in the salon.${combosDuration(menu)} To compare the pedicure options, read our guide to getting a `,
            link(ROUTES.pedicure, 'pedicure in Oviedo'),
            '.',
          ],
        ],
      },
      {
        heading: 'What to expect at your visit',
        steps: [
          'Book online, call (321) 444-6297 or walk in when a technician is available.',
          'When you arrive, choose your polish color and let your technician know about any nail art you would like.',
          'Old polish is removed, then your nails are trimmed and filed to the shape you want.',
          'Cuticles are softened and neatened, and your hands are moisturized with a short massage.',
          'Color goes on in thin coats; for gel, each coat is cured under a lamp.',
          'A top coat seals the color. Regular polish needs a little time to set before you leave.',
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
    areasText: [
      `Guests visit us for a manicure from ${AREAS_SERVED_TEXT}. If you are coming from Winter Springs, Chuluota, Geneva or Orlando, the salon is near SR 426 and SR 417 in the Clayton Crossing shopping center.`,
    ],
    priceGroups: [
      { category: 'Manicure' },
      {
        category: 'Kids',
        services: ['Kids Manicure', 'Kids Gel Manicure', 'Kids Polish Change - Hands', 'Kids Gel Polish - Hands'],
        heading: 'Kids Manicures',
      },
      { category: 'Mani + Pedi Combos' },
      {
        category: 'Add-Ons (Hands)',
        services: ['French Tip', 'Chrome', 'Cat Eye - Hands', 'Airbrush Ombre', 'Nail Design', 'Custom Design', 'Buff Shine'],
        heading: 'Nail Art Add-Ons',
        inSalonOnly: true,
      },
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
        question: 'How long does a manicure take?',
        answer: ({ menu }) =>
          `Times from our menu are approximate: ${durationList(menu, ['Classic Manicure', 'Gel Manicure'])}. Nail art add-ons can add time.${combosDuration(menu)}`,
      },
      {
        question: 'Do you offer manicures for kids?',
        answer:
          'Yes. The Kids Manicure and Kids Gel Manicure are on our online booking menu, along with a Kids Polish Change and Kids Gel Polish for hands. Their starting prices are listed on this page.',
      },
      {
        question: 'Can I add nail art to my manicure?',
        answer:
          'Yes. Nail art such as a French tip, chrome, cat eye, airbrush ombre or a custom design is added in the salon at your visit rather than booked online. Design work is priced by detail, so the final price can be higher than the starting price.',
      },
      {
        question: 'Should I get builder gel, Gel-X or dip instead of a manicure?',
        answer:
          'A manicure adds color to your natural nails without adding length. Builder gel adds structure, Gel-X adds length with soft gel tips, and dip powder is applied without a curing lamp. Each has its own guide, linked on this page, and your technician can help you choose.',
      },
      {
        question: 'Can I book a manicure and pedicure together?',
        answer: ({ menu }) =>
          `Yes. Our Mani + Pedi Combos pair a classic or gel manicure with a pedicure in one appointment, and you can book them online.${combosDuration(menu)}`,
      },
      {
        question: 'What are your hours?',
        answer: hoursAnswer,
      },
      {
        question: 'How do I get to the salon, and is there parking?',
        answer: DIRECTIONS_FAQ_ANSWER,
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
