const BOOKING_URL = "https://book.squareup.com/appointments/fl8h2tp00axipk/location/LK1MVZHGSP4V4/services";

const AboutSection = () => {
  return (
    <section id="about" className="relative py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center reveal">
          <p className="font-display text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">About</p>
          <h2 className="font-heading text-4xl md:text-6xl font-light mb-10 leading-tight">
            Crafted with <span className="italic gradient-text">intention</span>
          </h2>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
            MAREA is a Miami-based nail studio specializing in detailed, natural-looking nail art and luxury care.
            Every set is thoughtfully crafted — because your nails deserve to be a masterpiece.
          </p>
          <p className="font-body text-sm text-muted-foreground/70 leading-relaxed mb-12">
            Founded on a love for artistry and detail, we blend creativity with precision to deliver 
            nail experiences that feel personal and look effortlessly elevated.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-marea text-xs">
              Book Appointment
            </a>
            <a href="https://www.instagram.com/mareanailsalon" target="_blank" rel="noopener noreferrer" className="font-display text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300">
              Follow @mareanailsalon
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 reveal" style={{ transitionDelay: "150ms" }}>
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-light gradient-text">816+</p>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-2">Posts</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-light gradient-text">4.5k</p>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-2">Followers</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-light gradient-text">5.0</p>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-2">Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
