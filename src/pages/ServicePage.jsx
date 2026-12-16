import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import ROUTES from '../constants/routes';
import servicePages, { BOOKING_PARAGRAPH, PRICE_NOTE } from '../data/servicePages';
import { setFaqJsonLd, setPageSeo, setServiceJsonLd } from '../utils/seo';
import { IN_SALON_NOTE, findService, getCategory } from '../utils/nailposMenu';
import useBookingUrl from '../hooks/useBookingUrl';
import useHours, { weekdayGroups } from '../hooks/useHours';
import useNailposMenu from '../hooks/useNailposMenu';

/**
 * Resolve a page's priceGroups against the NailPOS menu (same data as online booking).
 * `category` takes the whole category; `services` picks named services (looked up across the
 * menu). Names missing from the menu are skipped, so prices are never invented.
 */
const resolvePriceGroups = (menu, priceGroups = []) =>
  priceGroups
    .map(({ category, services, heading, inSalonOnly }) => {
      const source = category ? getCategory(menu, category) : null;
      const items = services
        ? services
            .map((name) =>
              source?.services.find((service) => service.name.toLowerCase() === name.toLowerCase()) ||
              findService(menu, name)
            )
            .filter(Boolean)
        : source?.services || [];
      if (!items.length) return null;
      return {
        heading: heading || source?.name || category,
        items: items.map(({ name, price, inSalonOnly: itemInSalon }) => ({
          name,
          price,
          inSalonOnly: Boolean(inSalonOnly || itemInSalon),
        })),
      };
    })
    .filter(Boolean);

const ServicePage = ({ page }) => {
  const bookingUrl = useBookingUrl();
  const hours = useHours();
  const menu = useNailposMenu();
  const priceGroups = useMemo(() => resolvePriceGroups(menu, page.priceGroups), [menu, page]);
  const relatedPages = servicePages.filter((item) => item.path !== page.path);

  useEffect(() => {
    setPageSeo({
      title: page.title,
      description: page.metaDescription,
      path: page.path,
      keywords: `${page.serviceType.toLowerCase()} Oviedo FL, ${page.serviceType.toLowerCase()} near me Oviedo, Casabella Nails & Spa`,
    });
    setFaqJsonLd(page.faqs);
  }, [page]);

  // Offers mirror the displayed price tables, limited to services bookable online.
  useEffect(() => {
    setServiceJsonLd({
      name: page.schemaName,
      serviceType: page.serviceType,
      description: page.metaDescription,
      path: page.path,
      offers: priceGroups
        .flatMap((group) => group.items)
        .filter((item) => !item.inSalonOnly)
        .map(({ name, price }) => ({ name, price })),
    });
  }, [page, priceGroups]);

  return (
    <div className="service-landing">
      <section className="section service-landing-hero">
        <div className="container section-inner">
          <nav className="service-breadcrumbs" aria-label="Breadcrumb">
            <Link to={ROUTES.home}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.h1}</span>
          </nav>
          <header className="section-header">
            <span className="eyebrow">Casabella Nails &amp; Spa</span>
            <h1 className="section-title service-landing-title">{page.h1}</h1>
            {page.intro.map((paragraph) => (
              <p key={paragraph} className="section-description">
                {paragraph}
              </p>
            ))}
          </header>
          <div className="service-landing-actions">
            <Button to={bookingUrl}>Book Now</Button>
            <a className="btn btn-secondary" href="tel:+13214446297">
              Call (321) 444-6297
            </a>
          </div>
        </div>
      </section>

      <section className="section service-landing-body">
        <div className="container section-inner">
          <div className="service-landing-copy">
            {page.sections.map((section) => (
              <Card key={section.heading} className="service-landing-card">
                <h2 className="section-title service-landing-h2">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="section-description">
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="service-landing-list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Section eyebrow="Starting prices" title={`${page.navLabel} prices`}>
        <div className="service-price-groups">
          {priceGroups.map((group) => (
            <Card key={group.heading} className="service-price-card">
              <h3 className="section-title service-landing-h3">{group.heading}</h3>
              <table className="service-price-table">
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={item.name}>
                      <td>
                        {item.name}
                        {item.inSalonOnly ? <span className="in-salon-badge">In-salon</span> : null}
                      </td>
                      <td>From ${item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {group.items.some((item) => item.inSalonOnly) ? (
                <p className="in-salon-note">{IN_SALON_NOTE}</p>
              ) : null}
            </Card>
          ))}
        </div>
        <p className="muted service-price-note">{PRICE_NOTE}</p>
        <div className="service-landing-actions">
          <Button to={bookingUrl}>Book Now</Button>
          <Button to={ROUTES.services} variant="secondary">
            Full services menu
          </Button>
        </div>
      </Section>

      <Section eyebrow="Visit us" title="Book your appointment">
        <Card className="service-landing-card">
          <p className="section-description" style={{ marginTop: 0 }}>
            {BOOKING_PARAGRAPH}
          </p>
          <dl className="service-hours">
            {weekdayGroups(hours).map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.value}</dd>
              </div>
            ))}
            <div>
              <dt>Sat</dt>
              <dd>{hours.saturday}</dd>
            </div>
            <div>
              <dt>Sun</dt>
              <dd>{hours.sunday}</dd>
            </div>
          </dl>
          {hours.note ? <p className="muted">{hours.note}</p> : null}
          <div className="service-landing-actions">
            <Button to={bookingUrl}>Book Now</Button>
            <a className="btn btn-secondary" href="tel:+13214446297">
              Call (321) 444-6297
            </a>
            <Button to={ROUTES.contact} variant="secondary">
              Contact and directions
            </Button>
          </div>
        </Card>
      </Section>

      <Section eyebrow="FAQ" title={`${page.navLabel} questions`}>
        <div className="service-faq-list">
          {page.faqs.map((faq) => (
            <Card key={faq.question} className="service-landing-card">
              <h3 className="section-title service-landing-h3">{faq.question}</h3>
              <p className="section-description">{faq.answer}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="More nail services" title="Explore other services">
        <ul className="service-related-links">
          {relatedPages.map((item) => (
            <li key={item.path}>
              <Link to={item.path}>{item.linkText}</Link>
            </li>
          ))}
          <li>
            <Link to={ROUTES.services}>Full services menu</Link>
          </li>
          <li>
            <Link to={ROUTES.contact}>Contact and directions</Link>
          </li>
          <li>
            <Link to={ROUTES.home}>Casabella Nails &amp; Spa home</Link>
          </li>
        </ul>
      </Section>
    </div>
  );
};

export default ServicePage;
