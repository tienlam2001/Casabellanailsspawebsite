import { useMemo } from 'react';
import useNailposMenu from './useNailposMenu';

/**
 * Public service list, derived from the NailPOS menu (same source as online booking).
 * Item shape: { name, shortDescription, duration, priceFrom, category, inSalonOnly }.
 * The site's own Firestore `services` collection no longer drives public pages.
 */

// Neutral fallback descriptions (adapted from the old services.json) keyed by normalized name.
// Keep these free of longevity claims ("durable", "long-lasting", "long-wear", ...).
const FALLBACK_DESCRIPTIONS = {
  'classic manicure': 'Cuticle care, shaping, and polish.',
  'gel manicure': 'Manicure finished with gel polish cured under a lamp.',
  'acrylic full set': 'Acrylic extensions shaped to your length.',
  'acrylic fill in': 'Maintenance for acrylic sets.',
  'acrylic full set w gel': 'Acrylic extensions finished with gel polish.',
  'acrylic fill w gel': 'Acrylic maintenance with gel polish finish.',
  'acrylic ombre': 'Two-tone blended acrylic design.',
  'builder gel full set': 'Structured gel shaped over your natural nails.',
  'builder gel fill in': 'Maintenance for builder gel sets.',
  'gel x': 'Full coverage soft gel extension system.',
  'dip color': 'Dip powder color on natural nails.',
  'dip french': 'Classic French tip with dip powder.',
  'nail design': 'Custom art. Price varies based on design.',
  'cat eye hands': 'Magnetic cat eye effect.',
  'cat eye toes': 'Magnetic cat eye effect.',
  chrome: 'Mirror or iridescent chrome finish.',
  'french tip': 'Classic white or colored tips.',
  shape: 'Custom nail shaping (Almond, Coffin, Stiletto, etc).',
  length: 'Extra length for extensions.',
  'pedi gel polish': 'Add gel polish to any pedicure.',
  paraffin: 'Warm wax for soft skin.',
  '5 min massage': 'Extended foot and leg massage.',
  'golden pedicure': 'Luxurious golden treatment.',
  'organic pedicure': 'Organic products for a fresh feel.',
  'collagen pedicure': 'Deeply moisturizing collagen treatment.',
  eyebrows: 'Shaping and cleanup.',
  'full face': 'Complete face hair removal.',
  'kids manicure': 'For children under 12.',
  'kids pedicure': 'For children under 12.',
  'kids polish change hands': 'Regular polish change.',
  'kids polish change feet': 'Regular polish change.',
};

const BANNED_DESCRIPTION = /durab|long[\s-]*(lasting|wear|term)|lasts? (for )?weeks|chip[\s-]*(free|resistant)/i;

const normalizeKey = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/\bkid\b/g, 'kids')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const cleanDescription = (text) => {
  const value = String(text || '').trim();
  return value && !BANNED_DESCRIPTION.test(value) ? value : '';
};

const describe = (service) =>
  cleanDescription(service.description) || cleanDescription(FALLBACK_DESCRIPTIONS[normalizeKey(service.name)]);

export const toSiteServices = (categories) =>
  (categories || []).flatMap((category) =>
    category.services.map((service) => ({
      name: service.name,
      shortDescription: describe(service),
      duration: service.durationMinutes ? `${service.durationMinutes} min` : '',
      priceFrom: service.price,
      category: category.name,
      inSalonOnly: Boolean(service.inSalonOnly),
    })),
  );

const useServices = () => {
  const categories = useNailposMenu();
  return useMemo(() => toSiteServices(categories), [categories]);
};

export default useServices;
