import { useEffect } from 'react';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import ROUTES from '../constants/routes';
import { setPageSeo } from '../utils/seo';
import useBookingUrl from '../hooks/useBookingUrl';

const NotFound = () => {
  const bookingUrl = useBookingUrl();
  useEffect(() => {
    setPageSeo({
      title: 'Page not found',
      description:
        'The page you are looking for is unavailable. Return to Casabella Nails & Spa in Oviedo, Florida.',
      robots: 'noindex, follow',
    });
  }, []);

  return (
    <div>
      <Section titleAs="h1" title="Page not found" description="Let us guide you back to the Casabella Nails & Spa experience.">
        <Card>
          <p className="muted">
            The page you tried to reach does not exist. Browse services or book an appointment in Oviedo, Florida.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Button to={ROUTES.home}>Return Home</Button>
            <Button to={bookingUrl} variant="secondary">
              Book Now
            </Button>
          </div>
        </Card>
      </Section>
    </div>
  );
};

export default NotFound;
