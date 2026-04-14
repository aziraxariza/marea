const BOOKING_URL = "https://book.squareup.com/appointments/fl8h2tp00axipk/location/LK1MVZHGSP4V4/services";

const services = [
  {
    title: "Manicure",
    desc: "Classic and luxe manicures with meticulous shaping, cuticle care, and polished perfection.",
    number: "01",
    accent: "bg-marea-pink-light",
  },
  {
    title: "Pedicure",
    desc: "A relaxing pedicure experience featuring detailed care and the smoothest finish.",
    number: "02",
    accent: "bg-marea-lavender-light",
  },
  {
    title: "Nail Art",
    desc: "Hand-painted, one-of-a-kind designs — from minimal elegance to bold statement pieces.",
    number: "03",
    accent: "bg-marea-yellow-light",
  },
  {
    title: "Gel Extensions",
    desc: "Flawless, natural-looking extensions built for durability and effortless beauty.",
    number: "04",
    accent: "bg-marea-teal-light",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-20 reveal">
          <div>
            <p className="font-display text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">Services</p>
            <h2 className="font-heading text-4xl md:text-6xl font-light">What we do</h2>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-marea-outline text-xs mt-6 md:mt-0 w-fit">
            Book a Service
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal group glass-card rounded-2xl md:rounded-3xl p-7 md:p-10 hover-lift relative overflow-hidden"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Accent dot */}
              <div className={`absolute top-6 right-6 w-10 h-10 ${s.accent} rounded-full opacity-60 group-hover:scale-[3] transition-transform duration-700`} />
              
              <div className="relative z-10">
                <span className="font-display text-[10px] tracking-[0.3em] text-muted-foreground/50 mb-6 block">{s.number}</span>
                <h3 className="font-heading text-2xl md:text-3xl font-light mb-3 group-hover:gradient-text transition-all duration-300">{s.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-sm">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
