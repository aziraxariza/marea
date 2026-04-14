import { useState, useRef, useEffect } from "react";
import nail1 from "@/assets/nail1.png";
import nail2 from "@/assets/nail2.png";
import nail3 from "@/assets/nail3.png";
import nail4 from "@/assets/nail4.png";
import nail5 from "@/assets/nail5.png";
import nail6 from "@/assets/nail6.png";
import nail7 from "@/assets/nail7.png";
import nail8 from "@/assets/nail8.png";

const images = [
  { src: nail1, alt: "Lavender gel nails" },
  { src: nail2, alt: "Evil eye nail art" },
  { src: nail3, alt: "Pink French tips" },
  { src: nail4, alt: "Holiday berry nails" },
  { src: nail5, alt: "Halloween nail art" },
  { src: nail6, alt: "Colorful summer nails" },
  { src: nail7, alt: "Blue and gold nail art" },
  { src: nail8, alt: "Festive red tip nails" },
];

const GallerySection = () => {
  const [active, setActive] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  const startAutoplay = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((p) => (p + 1) % images.length);
    }, 4000);
  };

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      const child = scrollRef.current.children[active] as HTMLElement;
      if (child) {
        const containerW = scrollRef.current.offsetWidth;
        const childW = child.offsetWidth;
        const scrollTo = child.offsetLeft - containerW / 2 + childW / 2;
        scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
      }
    }
  }, [active]);

  const handleClick = (i: number) => {
    setActive(i);
    startAutoplay();
  };

  return (
    <section id="gallery" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 md:mb-16">
        <div className="text-center reveal">
          <p className="font-display text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">Portfolio</p>
          <h2 className="font-heading text-4xl md:text-6xl font-light">Our gallery</h2>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 md:gap-5 overflow-x-auto scrollbar-hide px-6 pb-4 snap-x snap-mandatory reveal"
      >
        {images.map((img, i) => (
          <div
            key={i}
            className={`flex-shrink-0 snap-center cursor-pointer transition-all duration-600 ease-out ${
              i === active ? "scale-100 opacity-100" : "scale-[0.92] opacity-50"
            }`}
            onClick={() => handleClick(i)}
          >
            <div className="w-56 h-72 sm:w-64 sm:h-80 md:w-72 md:h-96 rounded-2xl md:rounded-3xl overflow-hidden relative group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="flex justify-center mt-10 gap-1.5 reveal">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              i === active ? "w-10 bg-primary" : "w-3 bg-muted-foreground/20 hover:bg-muted-foreground/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
