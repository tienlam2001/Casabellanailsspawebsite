import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import ROUTES from '../constants/routes';
import useHours, { weekdayGroups } from '../hooks/useHours';
import useBookingUrl from '../hooks/useBookingUrl';
import servicePages from '../data/servicePages';
import { business } from '../utils/seo';

const Footer = () => {
  const bookingUrl = useBookingUrl();
  const hours = useHours();
  const weekdays = weekdayGroups(hours);

  return (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="space-y-3">
          <p className="brand-title">Casabella Nails &amp; Spa</p>
          <p className="muted">
            Clean, luxurious nail care and spa rituals crafted for Oviedo, Florida.
          </p>
          <Button to={bookingUrl} variant="primary" className="mt-2">
            Book Now
          </Button>
        </div>
        <div>
          <h3 className="eyebrow" style={{ marginBottom: '0.5rem' }}>
            Visit
          </h3>
          <p className="muted">
            <a
              href={business.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              2871 Clayton Crossing Way #1033, Oviedo, FL 32765
            </a>
            <br /> <br/>
            <a href="tel:+13214446297">(321) 444-6297</a> <br />
            oviedonail@gmail.com
          </p>
        </div>
        <div>
          <h3 className="eyebrow" style={{ marginBottom: '0.5rem' }}>
            Hours
          </h3>
          <p className="muted">
            {weekdays.map((g) => (
              <Fragment key={g.label}>{g.label}: {g.value} <br /></Fragment>
            ))}
            Sat: {hours.saturday} <br />
            Sun: {hours.sunday}
            {hours.note ? <><br />{hours.note}</> : null}
          </p>
        </div>
        <div>
          <h3 className="eyebrow" style={{ marginBottom: '0.5rem' }}>
            Nail Services in Oviedo
          </h3>
          <div className="footer-links muted">
            {servicePages.map((page) => (
              <Link key={page.path} to={page.path}>
                {page.navLabel}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="eyebrow" style={{ marginBottom: '0.5rem' }}>
            Explore
          </h3>
          <div className="flex flex-col gap-2 muted">
            <Link to={ROUTES.services}>
              Services
            </Link>
            <Link to={ROUTES.gallery}>
              Gallery
            </Link>
            <Link to={ROUTES.promotions}>
              Promotions
            </Link>
            <Link to={ROUTES.blog}>
              Blog
            </Link>
            <Link to={ROUTES.contact}>
              Contact
            </Link>
            <Link to={ROUTES.terms}>
              Terms of Service
            </Link>
            <Link to={ROUTES.privacy}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Casabella Nails &amp; Spa. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <span className="pill">Instagram</span>
          <span className="pill">Facebook</span>
        </div>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
