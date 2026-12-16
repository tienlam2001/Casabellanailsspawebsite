/**
 * NailPOS service menu (the same data glossos.app/bookappointment reads).
 *
 * Read-only access through the public Firestore REST API. This module must stay
 * free of browser-only and Vite-only imports: scripts/sync-nailpos-menu.mjs
 * imports it from Node to bake src/data/nailposMenu.json.
 */

export const NAILPOS_PROJECT = 'salonscheduler-5f516';
export const NAILPOS_SALON_ID = 'BpnhVIHQGrXkaLRrxZUbAC6PMea2';
export const NAILPOS_PATH = `artifacts/default-app-id/users/${NAILPOS_SALON_ID}/serviceCategories`;
export const NAILPOS_URL =
  `https://firestore.googleapis.com/v1/projects/${NAILPOS_PROJECT}/databases/(default)/documents/${NAILPOS_PATH}?pageSize=300`;
export const NAILPOS_TIMEOUT_MS = 6000;

export const IN_SALON_NOTE = 'In-salon items can be added at your visit; they are not bookable online.';

/** Convert a Firestore REST typed value into a plain JS value. */
export const fromFirestoreValue = (value) => {
  if (!value || typeof value !== 'object') return undefined;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return Number(value.doubleValue);
  if ('booleanValue' in value) return Boolean(value.booleanValue);
  if ('nullValue' in value) return null;
  if ('timestampValue' in value) return value.timestampValue;
  if ('arrayValue' in value) return (value.arrayValue?.values || []).map(fromFirestoreValue);
  if ('mapValue' in value) return fromFirestoreFields(value.mapValue?.fields);
  return undefined;
};

export const fromFirestoreFields = (fields = {}) =>
  Object.fromEntries(Object.entries(fields || {}).map(([key, val]) => [key, fromFirestoreValue(val)]));

const toNumber = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

const normalizeService = (raw) => {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.hidden === true || raw.archived === true) return null;
  const name = String(raw.name || '').trim();
  const price = toNumber(raw.price);
  if (!name || price === null) return null;
  return {
    name,
    price,
    durationMinutes: toNumber(raw.duration),
    description: String(raw.description || '').trim(),
    inSalonOnly: raw.online === false,
  };
};

/**
 * Normalize a Firestore REST list response into
 * [{ id, name, order, services: [{ name, price, durationMinutes, description, inSalonOnly }] }].
 * Hidden/archived services are dropped; categories without services are dropped.
 * Categories are sorted by `order`; services keep source order.
 */
export const parseFirestoreDocs = (json) => {
  const docs = Array.isArray(json?.documents) ? json.documents : [];
  return docs
    .map((doc) => {
      const data = fromFirestoreFields(doc?.fields);
      const name = String(data.name || '').trim();
      if (!name || data.hidden === true || data.archived === true) return null;
      const services = (Array.isArray(data.services) ? data.services : [])
        .map(normalizeService)
        .filter(Boolean);
      if (!services.length) return null;
      return {
        id: String(doc.name || '').split('/').pop() || name,
        name,
        order: toNumber(data.order) ?? Number.MAX_SAFE_INTEGER,
        services,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
};

/** Fetch and normalize the live NailPOS menu. Rejects on network error, non-2xx or timeout. */
export const fetchNailposMenu = async ({ signal } = {}) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), NAILPOS_TIMEOUT_MS);
  const onAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onAbort, { once: true });
  }
  try {
    const response = await fetch(NAILPOS_URL, { signal: controller.signal });
    if (!response.ok) throw new Error(`NailPOS menu request failed: ${response.status}`);
    return parseFirestoreDocs(await response.json());
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onAbort);
  }
};

const normalizeName = (value) => String(value || '').trim().toLowerCase();

export const getCategory = (menu, name) =>
  (menu || []).find((category) => normalizeName(category.name) === normalizeName(name)) || null;

export const findService = (menu, name) => {
  const target = normalizeName(name);
  for (const category of menu || []) {
    const service = category.services.find((item) => normalizeName(item.name) === target);
    if (service) return { ...service, category: category.name };
  }
  return null;
};
