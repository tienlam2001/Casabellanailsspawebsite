const ROUTES = {
  home: '/',
  services: '/services',
  pedicure: '/pedicure-oviedo-fl',
  manicure: '/manicure-oviedo-fl',
  gelNails: '/gel-nails-oviedo-fl',
  acrylicNails: '/acrylic-nails-oviedo-fl',
  dipPowderNails: '/dip-powder-nails-oviedo-fl',
  booking: '/booking',
  bookingExternal: 'https://go.glossos.app/casabella-web',
  rewardsExternal: 'https://luxloyaltyapp.com/',
  contactExternal: 'https://www.salonschedules.com/register/tHZA2wJGqJchzHYa1nS3JByAsIh1',
  gallery: '/gallery',
  promotions: '/promotions',
  promotionReminders: '/promotion-reminders',
  terms: '/terms',
  privacy: '/privacy',
  blog: '/blog',
  contact: '/contact',
  adminLogin: '/admin/login',
  adminAdvertise: '/admin/advertise',
  adminServices: '/admin/services',
  adminGallery: '/admin/gallery',
  adminBlog: '/admin/blog',
  adminPromotionReminders: '/admin/promotion-reminders',
};

// Public routes snapshotted to static HTML by scripts/prerender.mjs (keep this file free of
// imports so Node can load it directly). Admin and blog post detail routes are left to the SPA shell.
export const PRERENDER_ROUTES = [
  ROUTES.home,
  ROUTES.services,
  ROUTES.pedicure,
  ROUTES.manicure,
  ROUTES.gelNails,
  ROUTES.acrylicNails,
  ROUTES.dipPowderNails,
  ROUTES.booking,
  ROUTES.gallery,
  ROUTES.promotions,
  ROUTES.promotionReminders,
  ROUTES.blog,
  ROUTES.contact,
  ROUTES.terms,
  ROUTES.privacy,
];

export default ROUTES;
