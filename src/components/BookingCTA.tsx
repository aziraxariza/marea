const BOOKING_URL = "https://book.squareup.com/appointments/fl8h2tp00axipk/location/LK1MVZHGSP4V4/services";

const BookingCTA = () => {
  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="reveal relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden text-center" style={{ background: "var(--gradient-pink-lavender)" }}>
          {/* Decorative */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-8 left-12 w-32 h-32 rounded-full bg-primary-foreground/20 blur-[60px]" />
            <div className="absolute bottom-8 right-12 w-48 h-48 rounded-full bg-primary-foreground/10 blur-[80px]" />
          </div>

          <div className="relative z-10 py-16 px-8 md:py-24 md:px-16">
            <p className="font-display text-[10px] tracking-[0.4em] uppercase text-primary-foreground/60 mb-4">
              Don't wait
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-7xl text-primary-foreground font-light mb-6 leading-tight">
              Ready for your
              <br />
              <span className="italic">next set?</span>
            </h2>
            <p className="font-body text-primary-foreground/70 text-sm md:text-base mb-10 max-w-md mx-auto leading-relaxed">
              Book your appointment and let us create something beautiful for you.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full px-10 py-4 font-display text-xs tracking-[0.1em] uppercase font-medium transition-all duration-400 bg-primary-foreground text-primary hover:scale-103 hover:shadow-lg"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;
