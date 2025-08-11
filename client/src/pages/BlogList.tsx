import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Blog from "@/components/Blog";

export default function BlogList() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="pt-24">
        <div id="blog-full">
          <Blog showHeader={true} />
        </div>
      </div>

      <Footer />
    </div>
  );
}