import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Button from './Button';
import ROUTES from '../constants/routes';
import useBookingUrl from '../hooks/useBookingUrl';
import servicePages from '../data/servicePages';

const BOOKING_LINK_KEY = 'booking-external';

const buildLinks = (bookingUrl) => [
  { key: ROUTES.home, to: ROUTES.home, label: 'Home' },
  { key: ROUTES.services, to: ROUTES.services, label: 'Services' },
  { key: BOOKING_LINK_KEY, to: bookingUrl, label: 'Booking' },
  { key: ROUTES.gallery, to: ROUTES.gallery, label: 'Gallery' },
  { key: ROUTES.promotions, to: ROUTES.promotions, label: 'Promotions' },
  { key: ROUTES.promotionReminders, to: ROUTES.promotionReminders, label: 'Reminder Signup' },
  { key: ROUTES.blog, to: ROUTES.blog, label: 'Blog' },
  { key: ROUTES.contact, to: ROUTES.contact, label: 'Contact' },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const bookingUrl = useBookingUrl();
  const links = buildLinks(bookingUrl);
  const close = () => setOpen(false);

  const linkClasses = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to={ROUTES.home} className="brand" onClick={close}>
          <span className="brand-mark">C</span>
          <div className="brand-text">
            <p className="brand-title">Casabella</p>
            <p className="brand-subtitle">Nails &amp; Spa</p>
          </div>
        </Link>
        <nav className="nav-links">
          {links.map((link) =>
            link.key === ROUTES.services ? (
              <div key={link.key} className="nav-dropdown">
                <NavLink to={link.to} className={linkClasses} onClick={close}>
                  {link.label}
                </NavLink>
                <div className="nav-dropdown-menu">
                  <p className="nav-dropdown-heading">Nail Services in Oviedo</p>
                  {servicePages.map((page) => (
                    <NavLink key={page.path} to={page.path} className="nav-dropdown-link" onClick={close}>
                      {page.navLabel}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={link.key} to={link.to} className={linkClasses} onClick={close}>
                {link.label}
              </NavLink>
            )
          )}
          <Button to={bookingUrl} variant="primary">
            Book Now
          </Button>
        </nav>
        <button
          className="nav-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? '×' : '≡'}
        </button>
      </div>
      <div className={`container nav-mobile ${open ? 'open' : ''}`}>
        {links.map((link) => (
          <NavLink key={link.key} to={link.to} className={linkClasses} onClick={close}>
            {link.label}
          </NavLink>
        ))}
        <div className="nav-mobile-services" role="group" aria-label="Nail services in Oviedo">
          <p className="nav-dropdown-heading">Nail Services in Oviedo</p>
          {servicePages.map((page) => (
            <NavLink key={page.path} to={page.path} className={linkClasses} onClick={close}>
              {page.navLabel}
            </NavLink>
          ))}
        </div>
        <Button to={bookingUrl} variant="primary">
          Book Now
        </Button>
      </div>
    </header>
  );
};

export default NavBar;
