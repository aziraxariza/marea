import { useState, useEffect } from "react";

const BOOKING_URL = "https://book.squareup.com/appointments/fl8h2tp00axipk/location/LK1MVZHGSP4V4/services";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-card py-3" : "py-5"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-heading text-2xl md:text-3xl font-light tracking-[0.25em] text-foreground">
          MAREA
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300">
              {l.label}
            </a>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-marea text-xs px-6 py-2.5">
            Book Now
          </a>
        </div>

        {/* Mobile */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 relative w-8 h-6" aria-label="Menu">
          <span className={`absolute left-0 w-full h-[1.5px] bg-foreground transition-all duration-300 ${menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1.5px] bg-foreground transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 w-full h-[1.5px] bg-foreground transition-all duration-300 ${menuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="glass-card mx-4 mt-3 rounded-2xl p-6 flex flex-col gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="font-body text-sm tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-marea text-center text-xs px-6 py-3 mt-1">
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
