const reviews = [
    {
      text: "The Instagram for the salon attracted me immediately because they do incredible nail art and make your nails look extremely natural.",
      author: "via Yelp",
    },
    {
      text: "Amazing experience and Yelenis did an amazing job on my pedicure. Will definitely be coming back!",
      author: "via Yelp",
    },
    {
      text: "Very natural finish, the attention to detail is unmatched. Best nail salon in Miami hands down.",
      author: "via Google",
    },
  ];
  
  const Star = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="hsl(var(--marea-yellow))" className="inline-block">
      <path d="M7 0.5L8.6 5.1L13.5 5.4L9.7 8.4L10.9 13.2L7 10.6L3.1 13.2L4.3 8.4L0.5 5.4L5.4 5.1L7 0.5Z" />
    </svg>
  );
  
  const ReviewsSection = () => {
    return (
      <section id="reviews" className="relative py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="font-display text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">Testimonials</p>
            <h2 className="font-heading text-4xl md:text-6xl font-light">Kind words</h2>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="reveal glass-card rounded-2xl md:rounded-3xl p-7 md:p-9 hover-lift flex flex-col justify-between"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} />)}
                  </div>
                  <p className="font-body text-foreground/75 leading-relaxed text-sm mb-8">
                    &ldquo;{r.text}&rdquo;
                  </p>
                </div>
                <p className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground/60">
                  {r.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default ReviewsSection;
  