import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import FeaturedListings from "@/components/FeaturedListings";
import RealEstateMLS from "@/components/RealEstateMLS";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import SocialIntegration from "@/components/SocialIntegration";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Stats />
      <About />
      <FeaturedListings />
      <RealEstateMLS />
      <Blog limit={3} showHeader={true} />
      <Testimonials />
      <SocialIntegration />
      <Contact />
      <Footer />
    </div>
  );
}
