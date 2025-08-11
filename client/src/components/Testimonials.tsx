import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Renzo's strategic approach and attention to detail transformed our entire operational framework. The results exceeded our expectations and delivered lasting value to our organization.",
      name: "Sarah Johnson",
      title: "CEO, Innovation Corp",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      company: "Innovation Corp",
      rating: 5
    },
    {
      text: "Working with Renzo was exceptional. His expertise and collaborative approach helped us achieve milestones we didn't think were possible. The ROI has been outstanding.",
      name: "Michael Chen",
      title: "Director, Strategic Solutions",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      company: "Strategic Solutions Inc",
      rating: 5
    },
    {
      text: "Renzo brings a unique combination of analytical thinking and creative problem-solving. His contributions were invaluable to our success and long-term growth strategy.",
      name: "Emma Rodriguez",
      title: "VP Operations, TechFlow",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      company: "TechFlow Systems",
      rating: 5
    },
    {
      text: "The level of professionalism and innovation Renzo brought to our project was remarkable. He consistently delivered beyond expectations with creative solutions.",
      name: "David Park",
      title: "CTO, Digital Ventures",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      company: "Digital Ventures Ltd",
      rating: 5
    },
    {
      text: "Renzo's ability to understand complex challenges and provide elegant solutions is unmatched. Our partnership has been instrumental in driving significant growth.",
      name: "Lisa Thompson",
      title: "Managing Partner, Growth Capital",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      company: "Growth Capital Partners",
      rating: 5
    },
    {
      text: "The strategic insights and execution excellence Renzo provided transformed our operational efficiency. His impact continues to benefit our organization daily.",
      name: "James Mitchell",
      title: "President, Global Enterprises",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      company: "Global Enterprises Group",
      rating: 5
    }
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      align: 'start',
      slidesToScroll: 1,
      breakpoints: {
        '(min-width: 768px)': { slidesToScroll: 2 },
        '(min-width: 1024px)': { slidesToScroll: 3 }
      }
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onInit = useCallback((emblaApi: any) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`text-sm ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
        ★
      </span>
    ));
  };

  return (
    <section className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 mb-6">
            What Clients Say
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Discover how professional excellence and innovative solutions have made a meaningful impact on organizations and teams.
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4">
                  <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 h-full mx-2 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-electric-blue">
                        <Quote className="w-8 h-8" />
                      </div>
                      <div className="flex">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                      "{testimonial.text}"
                    </p>
                    
                    <div className="flex items-center">
                      <div className="relative">
                        <img 
                          src={testimonial.image} 
                          alt={`${testimonial.name} testimonial`} 
                          className="w-14 h-14 rounded-full object-cover mr-4 ring-2 ring-electric-blue/20" 
                        />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-electric-blue rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">✓</span>
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold text-charcoal text-lg">{testimonial.name}</div>
                        <div className="text-sm text-gray-600">{testimonial.title}</div>
                        <div className="text-xs text-electric-blue font-medium">{testimonial.company}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center mt-8 gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full w-12 h-12 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all duration-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Dot Indicators */}
            <div className="flex gap-2">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === selectedIndex
                      ? 'bg-electric-blue scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="rounded-full w-12 h-12 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all duration-200"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Statistics */}
          <div className="mt-12 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-electric-blue">50+</div>
                <div className="text-sm text-gray-600 mt-1">Satisfied Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-electric-blue">98%</div>
                <div className="text-sm text-gray-600 mt-1">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-electric-blue">5.0</div>
                <div className="text-sm text-gray-600 mt-1">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
