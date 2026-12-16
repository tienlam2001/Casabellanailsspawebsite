const Section = ({ id, eyebrow, title, titleAs = 'h2', description, children, className = '' }) => {
  const TitleTag = titleAs;
  return (
    <section id={id} className={`section reveal ${className}`}>
      <div className="container section-inner">
        {(eyebrow || title || description) && (
          <header className="section-header reveal reveal-delay-1">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {title ? <TitleTag className="section-title">{title}</TitleTag> : null}
            {description ? <p className="section-description">{description}</p> : null}
          </header>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
