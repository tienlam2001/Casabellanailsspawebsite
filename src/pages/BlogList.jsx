import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import ROUTES from '../constants/routes';
import { setLocalBusinessJsonLd, setPageSeo } from '../utils/seo';
import useBlogPosts from '../hooks/useBlogPosts';
import useBookingUrl from '../hooks/useBookingUrl';

const BlogList = () => {
  const bookingUrl = useBookingUrl();
  const postsData = useBlogPosts();

  useEffect(() => {
    setPageSeo({
      title: 'Oviedo & Orlando Nail Care Blog',
      description:
        'Read Casabella Nail & Spa tips for nail care, manicures, pedicures, spa rituals, hygiene, and local salon updates for Oviedo and the greater Orlando area.',
      path: ROUTES.blog,
      keywords:
        'Oviedo nail care blog, manicure tips Oviedo, pedicure tips Oviedo, nail salon hygiene Oviedo, Orlando nail care tips, Casabella Nail Spa blog',
    });
    setLocalBusinessJsonLd();
  }, []);

  const posts = useMemo(
    () =>
      [...postsData].sort(
        (a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf()
      ),
    [postsData]
  );

  return (
    <div>
      <Section
        eyebrow="Journal"
        title="Oviedo nail care and spa guidance"
        description="Tips from our Oviedo, FL nail salon designed to keep your manicure immaculate and your spa days restorative."
      >
        <div className="grid-2" style={{ alignItems: 'start', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {posts.map((post) => (
              <Card key={post.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <p className="eyebrow" style={{ color: 'rgba(31,41,51,0.55)' }}>
                  {new Date(post.date).toLocaleDateString()}
                </p>
                <Link to={`${ROUTES.blog}/${post.slug}`} style={{ color: 'inherit' }}>
                  <h3 className="section-title" style={{ fontSize: '1.4rem', margin: 0 }}>
                    {post.title}
                  </h3>
                </Link>
                <p className="section-description" style={{ marginTop: '0.25rem' }}>
                  {post.excerpt}
                </p>
                <div className="blog-tags">
                  {post.tags?.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <Button to={`${ROUTES.blog}/${post.slug}`} variant="ghost">
                    Read Post →
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Card>
              <p className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                Visit us
              </p>
              <p className="muted" style={{ marginTop: 0 }}>
                Casabella Nail & Spa <br />
                Oviedo, Florida <br />
                <a href="tel:+13214446297">(321) 444-6297</a>
              </p>
              <p className="muted">
                Cleanliness-first manicures, spa pedicures, and restorative treatments.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
                <Button to={bookingUrl}>Book Now</Button>
                <Button to={ROUTES.services} variant="secondary">
                  Services
                </Button>
              </div>
            </Card>
            <Card>
              <p className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                Popular topics
              </p>
              <div className="blog-tags" style={{ marginTop: '0.35rem' }}>
                <span className="pill">Nail Care</span>
                <span className="pill">Spa Rituals</span>
                <span className="pill">Oviedo</span>
                <span className="pill">Hygiene</span>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default BlogList;
