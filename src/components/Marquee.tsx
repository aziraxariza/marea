const Marquee = () => {
    const words = ["Manicure", "Pedicure", "Nail Art", "Gel Extensions", "Luxury Care", "Natural Finish", "Hand-Painted", "Miami"];
  
    return (
      <section className="py-6 md:py-10 overflow-hidden border-y border-border/40">
        <div className="marquee-track">
          {[...words, ...words].map((word, i) => (
            <span key={i} className="flex items-center gap-6 md:gap-10 px-6 md:px-10">
              <span className="font-heading text-xl md:text-3xl font-light text-foreground/20 whitespace-nowrap italic">
                {word}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/30 flex-shrink-0" />
            </span>
          ))}
        </div>
      </section>
    );
  };
  
  export default Marquee;
  