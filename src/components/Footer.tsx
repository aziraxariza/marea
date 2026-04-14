const BOOKING_URL = "https://book.squareup.com/appointments/fl8h2tp00axipk/location/LK1MVZHGSP4V4/services";

const Footer = () => {
  return (
    <footer id="contact" className="relative py-16 md:py-20 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-heading text-3xl font-light tracking-[0.2em] mb-3">MAREA</h3>
            <p className="font-body text-xs text-muted-foreground leading-relaxed max-w-xs">
              Premium nail artistry in the heart of Miami. Every detail, perfected.
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4">Hours</h4>
            <div className="space-y-2">
              <p className="font-body text-sm text-foreground/70">Tuesday – Saturday</p>
              <p className="font-body text-sm text-foreground/70">9:00 AM – 6:00 PM</p>
              <p className="font-body text-xs text-muted-foreground/60 mt-1">Last appointment at 6 PM</p>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-display text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4">Location</h4>
            <p className="font-body text-sm text-foreground/70">Miami, FL</p>
            <p className="font-body text-xs text-muted-foreground/60 mt-2">DM us on Instagram for details</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4">Navigate</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Services", href: "#services" },
                { label: "Gallery", href: "#gallery" },
                { label: "Reviews", href: "#reviews" },
                { label: "About", href: "#about" },
                { label: "Book Appointment", href: BOOKING_URL, external: true },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="font-body text-sm text-foreground/60 hover:text-primary transition-colors duration-300"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/20">
          <p className="font-body text-[10px] tracking-[0.1em] text-muted-foreground/50">
            &copy; 2026 MAREA Nail Salon. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="https://www.instagram.com/mareanailsalon" target="_blank" rel="noopener noreferrer" className="group" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground/40 group-hover:text-primary transition-colors duration-300">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="group" aria-label="TikTok">
              <svg width="18" height="18" viewBox="0 0 24 24" className="text-muted-foreground/40 group-hover:text-primary transition-colors duration-300" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.57 6.33 6.33 0 0 0 9.37 22a6.33 6.33 0 0 0 6.33-6.33V9.14a8.16 8.16 0 0 0 3.89.98V6.69z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
