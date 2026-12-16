import { useEffect, useState } from 'react';
import bakedMenu from '../data/nailposMenu.json';
import { fetchNailposMenu } from '../utils/nailposMenu';

const BAKED_CATEGORIES = Array.isArray(bakedMenu?.categories) ? bakedMenu.categories : [];

// One live request per page load, shared by every component using the hook.
let liveCategories = null;
let livePromise = null;

const hasServices = (categories) =>
  Array.isArray(categories) && categories.some((category) => category.services?.length > 0);

const loadLiveMenu = () => {
  if (!livePromise) {
    livePromise = fetchNailposMenu()
      .then((categories) => {
        if (hasServices(categories)) liveCategories = categories;
        return liveCategories;
      })
      .catch(() => null);
  }
  return livePromise;
};

/**
 * NailPOS categories: [{ id, name, order, services: [{ name, price, durationMinutes, description, inSalonOnly }] }].
 * Starts with the baked JSON (so pre-rendered HTML has prices), then swaps in live data if it loads.
 */
const useNailposMenu = () => {
  const [categories, setCategories] = useState(() => liveCategories || BAKED_CATEGORIES);

  useEffect(() => {
    let active = true;
    loadLiveMenu().then((live) => {
      if (active && live) setCategories(live);
    });
    return () => {
      active = false;
    };
  }, []);

  return categories;
};

export default useNailposMenu;
