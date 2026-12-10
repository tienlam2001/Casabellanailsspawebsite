import ROUTES from '../constants/routes';

/**
 * Ad-attribution params forwarded to the external booking site.
 * Order here is the order they appear in the booking URL.
 */
export const AD_PARAM_KEYS = Object.freeze([
  'gclid',
  'gbraid',
  'wbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]);

export const AD_PARAMS_STORAGE_KEY = 'casabella_ad_params';

const getWindowSearch = () => (typeof window === 'undefined' ? '' : window.location.search);

/** Extract whitelisted, non-empty ad params from a query string, in whitelist order. */
export const extractAdParams = (search = '') => {
  let source;
  try {
    source = new URLSearchParams(search || '');
  } catch {
    return [];
  }
  const params = [];
  AD_PARAM_KEYS.forEach((key) => {
    const value = source.get(key);
    if (value) params.push([key, value]);
  });
  return params;
};

/** Normalize an arbitrary object into whitelisted [key, value] pairs, in whitelist order. */
const normalizeAdParams = (value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];
  const params = [];
  AD_PARAM_KEYS.forEach((key) => {
    const entry = value[key];
    if (typeof entry === 'string' && entry) params.push([key, entry]);
  });
  return params;
};

export const readStoredAdParams = () => {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return [];
    const raw = window.sessionStorage.getItem(AD_PARAMS_STORAGE_KEY);
    return raw ? normalizeAdParams(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
};

export const storeAdParams = (params) => {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.setItem(AD_PARAMS_STORAGE_KEY, JSON.stringify(Object.fromEntries(params)));
  } catch {
    // sessionStorage unavailable (private mode / quota / disabled) — ignore.
  }
};

/**
 * Current URL params take priority (and refresh the stored copy);
 * otherwise fall back to params captured earlier in this session.
 */
export const resolveAdParams = (search = getWindowSearch()) => {
  const current = extractAdParams(search);
  if (current.length) {
    storeAdParams(current);
    return current;
  }
  return readStoredAdParams();
};

/** Capture landing ad params into sessionStorage. Call once at startup. */
export const captureAdParams = (search = getWindowSearch()) => {
  resolveAdParams(search);
};

/** Append [key, value] pairs to a base URL. Returns the base unchanged when empty. */
export const appendParams = (baseUrl, params) => {
  if (!params || !params.length) return baseUrl;
  const query = new URLSearchParams(params).toString();
  const [withoutHash, hash] = baseUrl.split('#');
  const separator = withoutHash.includes('?') ? '&' : '?';
  return `${withoutHash}${separator}${query}${hash !== undefined ? `#${hash}` : ''}`;
};

/** Booking URL with the current (or session-stored) ad params, computed at call time. */
export const getBookingUrl = (search = getWindowSearch()) => (
  appendParams(ROUTES.bookingExternal, resolveAdParams(search))
);
