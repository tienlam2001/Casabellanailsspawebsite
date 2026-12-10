import { useEffect, useReducer } from 'react';
import { useLocation } from 'react-router-dom';
import { getBookingUrl } from '../utils/bookingParams';

/**
 * Booking URL including whitelisted ad params. Re-renders on route/query
 * changes (via useLocation) and on popstate, so rendered hrefs stay current.
 */
const useBookingUrl = () => {
  const location = useLocation();
  const [, forceUpdate] = useReducer((n) => n + 1, 0);

  useEffect(() => {
    window.addEventListener('popstate', forceUpdate);
    return () => window.removeEventListener('popstate', forceUpdate);
  }, []);

  // Router's search is the source of truth for the current page's query.
  return getBookingUrl(location.search);
};

export default useBookingUrl;
