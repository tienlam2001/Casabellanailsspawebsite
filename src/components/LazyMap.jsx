import { useEffect, useRef, useState } from 'react';
import { business } from '../utils/seo';

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Casabella+Nails+%26+Spa,+2871+Clayton+Crossing+Way+%231033,+Oviedo,+FL+32765&output=embed';

const supportsIntersectionObserver = () =>
  typeof window !== 'undefined' && 'IntersectionObserver' in window;

// The pre-render script drives a headless browser; never bake the map iframe into a snapshot.
const isAutomatedBrowser = () => typeof navigator !== 'undefined' && navigator.webdriver === true;

/**
 * Google Map that only loads its iframe when the box scrolls near the viewport.
 * The box keeps a fixed aspect ratio so swapping the placeholder for the iframe
 * causes no layout shift.
 */
const LazyMap = ({ className = '' }) => {
  const boxRef = useRef(null);
  // Without IntersectionObserver support, mount the iframe right away.
  const [showMap, setShowMap] = useState(() => !isAutomatedBrowser() && !supportsIntersectionObserver());

  useEffect(() => {
    if (showMap || isAutomatedBrowser()) return undefined;
    const node = boxRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [showMap]);

  return (
    <div ref={boxRef} className={`lazy-map ${className}`.trim()}>
      {showMap ? (
        <iframe
          className="lazy-map-frame"
          title="Map to Casabella Nails & Spa in Oviedo, FL"
          src={MAP_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="lazy-map-placeholder">
          <p className="lazy-map-name">{business.name}</p>
          <p className="lazy-map-address">
            {business.streetAddress}
            <br />
            {business.locality}, {business.region} {business.postalCode}
          </p>
          <a href={business.mapUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
        </div>
      )}
    </div>
  );
};

export default LazyMap;
