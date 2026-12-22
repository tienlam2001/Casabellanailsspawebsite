import { useEffect, useMemo, useState } from 'react';
import Section from '../components/Section';
import SmartPricingMenu from '../components/SmartPricingMenu';
import Card from '../components/Card';
import Button from '../components/Button';
import ROUTES from '../constants/routes';
import { Link } from 'react-router-dom';
import { setPageSeo, setServiceCatalogJsonLd } from '../utils/seo';
import servicePages from '../data/servicePages';
import useServices from '../hooks/useServices';
import useBookingUrl from '../hooks/useBookingUrl';
import { IN_SALON_NOTE } from '../utils/nailposMenu';

const serviceKey = (service) => `${service.name}::${service.category}`;

// Contextual links from NailPOS category cards to the matching service guide.
const CATEGORY_GUIDES = {
  Pedicure: {
    lead: 'Compare every pedicure, gel on toes and kids options in our guide to a',
    anchor: 'pedicure in Oviedo',
    to: ROUTES.pedicure,
  },
  Manicure: {
    lead: 'Classic vs gel, nail art add-ons and kids options are covered in our guide to a',
    anchor: 'manicure in Oviedo',
    to: ROUTES.manicure,
  },
};

const initialCategory = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 719px)').matches
    ? 'Manicure'
    : 'All';

const Services = () => {
  const bookingUrl = useBookingUrl();
  // NailPOS menu (same data as online booking); categories already sorted by NailPOS order.
  const services = useServices();
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  useEffect(() => {
    setPageSeo({
      title: 'Nail Services in Oviedo, FL Near Orlando',
      description:
        'Explore nail services at Casabella Nails & Spa in Oviedo, FL, near Orlando: manicures, pedicures, acrylic nails, dip powder, builder gel, Gel-X, nail art, waxing, and kids services.',
      path: ROUTES.services,
      keywords:
        'nail services Oviedo FL, manicure prices Oviedo, pedicure prices Oviedo, acrylic nails Oviedo, dip powder nails Oviedo, builder gel Oviedo, Gel-X Oviedo, waxing Oviedo',
    });
  }, []);

  // Keep structured data in sync with the rendered list (baked menu first, then live data).
  useEffect(() => {
    setServiceCatalogJsonLd(services);
  }, [services]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(services.map((item) => item.category)))],
    [services]
  );

  // If the live menu drops the selected category, fall back to showing everything.
  const selectedCategory = categories.includes(activeCategory) ? activeCategory : 'All';

  const groupedServices = useMemo(() => {
    const visible =
      selectedCategory === 'All'
        ? services
        : services.filter((item) => item.category === selectedCategory);

    const groups = new Map();
    visible.forEach((service) => {
      if (!groups.has(service.category)) groups.set(service.category, []);
      groups.get(service.category).push(service);
    });
    return Array.from(groups, ([category, items]) => ({ category, items }));
  }, [selectedCategory, services]);

  const totalVisible = groupedServices.reduce((sum, group) => sum + group.items.length, 0);
  const allVisibleItems = groupedServices.flatMap((group) => group.items);
  const minPrice = allVisibleItems.length ? Math.min(...allVisibleItems.map((item) => item.priceFrom)) : 0;
  const maxPrice = allVisibleItems.length ? Math.max(...allVisibleItems.map((item) => item.priceFrom)) : 0;

  return (
    <div className="services-page">
      <Section
        eyebrow="Services Menu"
        titleAs="h1"
        title="Nail services in Oviedo, FL"
        description="Compare services, timing, and starting prices at a glance. Every appointment can be tailored to your preferences."
        className="services-section"
      >
        <nav className="service-quick-links" aria-label="Nail service guides">
          {servicePages.map((page) => (
            <Link key={page.path} to={page.path} className="pill">
              {page.linkText}
            </Link>
          ))}
        </nav>
        <p className="section-description services-guides-intro">
          Planning a specific visit? Our guides to getting a{' '}
          <Link className="content-link" to={ROUTES.pedicure}>pedicure in Oviedo</Link> and a{' '}
          <Link className="content-link" to={ROUTES.manicure}>manicure in Oviedo</Link> compare each option, explain
          what happens at your appointment and answer common questions.
        </p>
        <SmartPricingMenu services={services} />
        <div className="services-toolbar reveal reveal-delay-1">
          <label className="services-mobile-picker">
            <span>Choose a category</span>
            <select value={selectedCategory} onChange={(event) => setActiveCategory(event.target.value)}>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>
          <div className="services-filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`services-filter-chip ${selectedCategory === category ? 'active' : ''}`}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
          <div className="services-stats">
            <span className="pill">{totalVisible} services</span>
            <span className="pill">From ${minPrice}</span>
            <span className="pill">Up to ${maxPrice}</span>
          </div>
        </div>

        <div className="services-group-list">
          {groupedServices.map((group) => (
            <Card key={group.category} className="services-group-card reveal">
              <div className="services-group-header">
                <h3 className="section-title services-group-title">{group.category}</h3>
                <span className="pill">{group.items.length} options</span>
              </div>
              {CATEGORY_GUIDES[group.category] ? (
                <p className="service-description services-group-guide">
                  {CATEGORY_GUIDES[group.category].lead}{' '}
                  <Link className="content-link" to={CATEGORY_GUIDES[group.category].to}>
                    {CATEGORY_GUIDES[group.category].anchor}
                  </Link>
                  .
                </p>
              ) : null}

              <div className="services-items">
                {group.items.map((service) => (
                  <article key={serviceKey(service)} className="service-item">
                    <div className="service-main">
                      <h4 className="service-name">
                        {service.name}
                        {service.inSalonOnly ? <span className="in-salon-badge">In-salon</span> : null}
                      </h4>
                      {service.shortDescription ? (
                        <p className="service-description">{service.shortDescription}</p>
                      ) : null}
                    </div>
                    <div className="service-meta">
                      <p className="service-price-label">From</p>
                      <p className="service-price-value">${service.priceFrom}+</p>
                      <p className="service-duration">{service.duration}</p>
                    </div>
                  </article>
                ))}
              </div>
              {group.items.some((service) => service.inSalonOnly) ? (
                <p className="in-salon-note">{IN_SALON_NOTE}</p>
              ) : null}
            </Card>
          ))}
        </div>

        <div className="card services-cta">
          <div className="muted">
            <p className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              Oviedo appointments
            </p>
            <p>Choose your service list, then add preferences during booking notes. We serve Oviedo, Winter Springs, Chuluota, Geneva, Orlando, and nearby Seminole County communities.</p>
          </div>
          <Button to={bookingUrl}>Request Booking</Button>
        </div>
      </Section>
    </div>
  );
};

export default Services;
