import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import ROUTES from '../constants/routes';
import servicePages, {
  BOOKING_PARAGRAPH,
  DIRECTIONS_URL,
  LOCATION_PARAGRAPH,
  PRICE_NOTE,
} from '../data/servicePages';
import { setFaqJsonLd, setPageSeo, setServiceJsonLd } from '../utils/seo';
import { IN_SALON_NOTE, findService, getCategory } from '../utils/nailposMenu';
import useBookingUrl from '../hooks/useBookingUrl';
import useHours, { weekdayGroups } from '../hooks/useHours';
import useNailposMenu from '../hooks/useNailposMenu';
import pedicureArea from '../assets/interior/Interior3.webp';
import pedicureAreaSmall from '../assets/interior/Interior3-640w.webp';
import nailArtShort from '../assets/nails/Nail3.webp';
import nailArtShortSmall from '../assets/nails/Nail3-480w.webp';
import nailArtFrench from '../assets/nails/Nail2.webp';
import nailArtFrenchSmall from '../assets/nails/Nail2-480w.webp';

// Photos referenced by `images[].key` in src/data/servicePages.js. width/height are the
// intrinsic size of the large file so the browser reserves space (no layout shift).
const IMAGES = {
  pedicureArea: {
    src: pedicureArea,
    srcSet: `${pedicureAreaSmall} 640w, ${pedicureArea} 1200w`,
    width: 1200,
    height: 816,
    sizes: '(max-width: 920px) calc(100vw - 3rem), 832px',
  },
  nailArtShort: {
    src: nailArtShort,
    srcSet: `${nailArtShortSmall} 480w, ${nailArtShort} 900w`,
    width: 900,
    height: 1200,
    sizes: '(max-width: 520px) calc(50vw - 2rem), 410px',
  },
  nailArtFrench: {
    src: nailArtFrench,
    srcSet: `${nailArtFrenchSmall} 480w, ${nailArtFrench} 910w`,
    width: 910,
    height: 1200,
    sizes: '(max-width: 520px) calc(50vw - 2rem), 410px',
  },
};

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

/** Rich text value -> string | parts array (see the header comment in servicePages.js). */
const resolveText = (value, context) => (typeof value === 'function' ? value(context) : value);

const RichText = ({ value }) => {
  if (!Array.isArray(value)) return value;
  return value.map((part, index) => {
    if (typeof part === 'string') return part;
    if (part.to) {
      return (
        <Link key={index} to={part.to}>
          {part.text}
        </Link>
      );
    }
    return (
      <a key={index} href={part.href} target="_blank" rel="noopener noreferrer">
        {part.text}
      </a>
    );
  });
};

const textKey = (value, index) => (typeof value === 'string' ? value : `part-${index}`);

// NailPOS descriptions are shown as-is, except promotional combo text.
const menuDescription = (service) =>
  service?.description && !/\bsave\b|\$/i.test(service.description) ? service.description : '';

const ServiceImage = ({ image }) => {
  const meta = IMAGES[image.key];
  if (!meta) return null;
  return (
    <figure className="service-figure">
      <img
        src={meta.src}
        srcSet={meta.srcSet}
        sizes={meta.sizes}
        width={meta.width}
        height={meta.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
      />
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
};

const ServicePage = ({ page }) => {
  const bookingUrl = useBookingUrl();
  const hours = useHours();
  const menu = useNailposMenu();
  const priceGroups = useMemo(() => resolvePriceGroups(menu, page.priceGroups), [menu, page]);
  const relatedPages = servicePages.filter((item) => item.path !== page.path);

  const hourRows = useMemo(
    () => [
      ...weekdayGroups(hours),
      { label: 'Sat', value: hours.saturday },
      { label: 'Sun', value: hours.sunday },
    ],
    [hours]
  );
  const context = useMemo(() => ({ menu, hours, hourRows }), [menu, hours, hourRows]);
  // Answers may quote NailPOS durations or the live hours; the same strings feed the JSON-LD.
  const faqs = useMemo(
    () => page.faqs.map((faq) => ({ question: faq.question, answer: resolveText(faq.answer, context) })),
    [page, context]
  );

  useEffect(() => {
    setPageSeo({
      title: page.title,
      description: page.metaDescription,
      path: page.path,
      keywords: `${page.serviceType.toLowerCase()} Oviedo FL, ${page.serviceType.toLowerCase()} near me Oviedo, Casabella Nails & Spa`,
    });
  }, [page]);

  useEffect(() => {
    setFaqJsonLd(faqs);
  }, [faqs]);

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

  const renderParagraphs = (paragraphs = []) =>
    paragraphs.map((paragraph, index) => {
      const value = resolveText(paragraph, context);
      return (
        <p key={textKey(value, index)} className="section-description">
          <RichText value={value} />
        </p>
      );
    });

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
            {renderParagraphs(page.intro)}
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
                {renderParagraphs(section.paragraphs)}
                {section.compare ? (
                  <div className="service-compare">
                    {section.compare.map((item) => {
                      const service = findService(menu, item.service);
                      if (!service) return null;
                      const description = menuDescription(service);
                      return (
                        <div key={item.service} className="service-compare-item">
                          <h3 className="section-title service-landing-h3">
                            {service.name}
                            {service.inSalonOnly ? <span className="in-salon-badge">In-salon</span> : null}
                          </h3>
                          {service.durationMinutes ? (
                            <p className="service-compare-meta">About {service.durationMinutes} minutes</p>
                          ) : null}
                          {description ? (
                            <p className="section-description">Includes: {description}</p>
                          ) : null}
                          <p className="section-description">{item.text}</p>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
                {renderParagraphs(section.closing)}
                {section.list ? (
                  <ul className="service-landing-list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.steps ? (
                  <ol className="service-landing-list service-landing-steps">
                    {section.steps.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                ) : null}
                {section.images ? (
                  <div className={`service-figures service-figures-${section.images.length}`}>
                    {section.images.map((image) => (
                      <ServiceImage key={image.key} image={image} />
                    ))}
                  </div>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Section eyebrow="Starting prices" title={page.priceTitle || `${page.navLabel} prices`}>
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

      {page.localDetails ? (
        <>
          <Section eyebrow="Visit us" title="Find us: location, parking and directions">
            <Card className="service-landing-card">
              <p className="section-description" style={{ marginTop: 0 }}>
                {LOCATION_PARAGRAPH}
              </p>
              <h3 className="section-title service-landing-h3">Hours</h3>
              <dl className="service-hours">
                {hourRows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              {hours.note ? <p className="muted">{hours.note}</p> : null}
              <div className="service-landing-actions">
                <a className="btn btn-primary" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
                <a className="btn btn-secondary" href="tel:+13214446297">
                  Call (321) 444-6297
                </a>
                <Button to={bookingUrl} variant="secondary">
                  Book Now
                </Button>
              </div>
            </Card>
          </Section>

          <Section eyebrow="Service area" title="Nearby areas we serve">
            <Card className="service-landing-card">{renderParagraphs(page.areasText)}</Card>
          </Section>
        </>
      ) : (
        <Section eyebrow="Visit us" title="Book your appointment">
          <Card className="service-landing-card">
            <p className="section-description" style={{ marginTop: 0 }}>
              {BOOKING_PARAGRAPH}
            </p>
            <dl className="service-hours">
              {hourRows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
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
      )}

      <Section eyebrow="FAQ" title={page.faqTitle || `${page.navLabel} questions`}>
        <div className="service-faq-list">
          {faqs.map((faq) => (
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
