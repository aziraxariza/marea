const BOOKING_URL = "https://book.squareup.com/appointments/fl8h2tp00axipk/location/LK1MVZHGSP4V4/services";

const HeroSection = () => {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center gradient-hero overflow-hidden px-6">
      {/* Soft blobs */}
      <div className="absolute top-16 left-8 w-60 h-60 md:w-80 md:h-80 rounded-full bg-marea-pink-light opacity-50 blur-[80px] animate-float" />
      <div className="absolute bottom-16 right-8 w-72 h-72 md:w-96 md:h-96 rounded-full bg-marea-lavender-light opacity-40 blur-[100px] animate-float-slow" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-marea-yellow-light opacity-30 blur-[60px] animate-drift" />

      <div className="relative z-10 text-center max-w-3xl mx-auto animate-page-load">
        <p className="font-display text-[10px] sm:text-xs tracking-[0.5em] uppercase text-muted-foreground mb-8">
          Miami Nail Studio
        </p>

        <h1 className="font-heading text-[2.8rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-light leading-[1.1] mb-8 tracking-[-0.01em]">
          Art for your
          <br />
          <span className="gradient-text italic font-medium">nails</span>
        </h1>

        <p className="font-body text-base md:text-lg text-muted-foreground max-w-sm mx-auto mb-12 font-light leading-relaxed">
          Where creativity meets precision — hand-crafted nail artistry in the heart of Miami.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-marea text-xs sm:text-sm">
            Book Your Appointment
          </a>
          <a href="#gallery" className="btn-marea-outline text-xs sm:text-sm">
            View Our Work
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-body text-[9px] tracking-[0.3em] uppercase text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-8 bg-muted-foreground/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-primary animate-[line-grow_2s_ease-in-out_infinite] origin-top" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
