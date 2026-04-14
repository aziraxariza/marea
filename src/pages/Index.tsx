import { useEffect } from "react";
import SparkleCursor from "@/components/SparkleCursor";
import FloatingElements from "@/components/FloatingElements";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import BookingCTA from "@/components/BookingCTA";
import ReviewsSection from "@/components/ReviewsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Scroll reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SparkleCursor />
      <FloatingElements />
      <Navbar />
  
      <main className="container mx-auto px-6">
        <HeroSection />
        <Marquee />
        <ServicesSection />
        <GallerySection />
        <BookingCTA />
        <ReviewsSection />
        <AboutSection />
      </main>
  
      <Footer />
    </div>
  );
};

export default Index;