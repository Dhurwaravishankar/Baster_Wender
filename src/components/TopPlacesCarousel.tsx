import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import chitrakoteImage from "@/assets/chitrakote-hero.jpg";
import danteshwariImage from "@/assets/danteshwari-temple.jpg";
import kangerImage from "@/assets/kanger-valley.jpg";
import barsurImage from "@/assets/barsur-temples.jpg";
import haatImage from "@/assets/haat-bazaar.jpg";
import { useEffect, useRef } from "react";

const TopPlacesCarousel = () => {
  const places = [
    {
      name: "Chitrakote Waterfall",
      image: chitrakoteImage,
      description: "The 'Niagara of India' - A magnificent waterfall cascading from 95 feet",
      rating: 4.8
    },
    {
      name: "Danteshwari Temple",
      image: danteshwariImage,
      description: "Sacred temple of Goddess Danteshwari, the presiding deity of Bastar",
      rating: 4.7
    },
    {
      name: "Kanger Valley National Park",
      image: kangerImage,
      description: "Pristine wilderness with unique caves, waterfalls and diverse wildlife",
      rating: 4.6
    },
    {
      name: "Barsur",
      image: barsurImage,
      description: "Ancient town with 147 temples - A treasure trove of history",
      rating: 4.5
    },
    {
      name: "Haat Bazaar",
      image: haatImage,
      description: "Vibrant tribal market showcasing authentic Bastar handicrafts",
      rating: 4.4
    },
    {
      name: "Tirathgarh Waterfall",
      image: chitrakoteImage,
      description: "Multi-tiered waterfall creating a mesmerizing natural spectacle",
      rating: 4.6
    }
  ];

  const autoScrollRef = useRef<NodeJS.Timeout>();

  const scrollToNext = () => {
    const carousel = document.querySelector('[data-carousel="root"]');
    if (carousel) {
      const scrollWidth = carousel.scrollWidth;
      const clientWidth = carousel.clientWidth;
      const currentScroll = carousel.scrollLeft;
      
      if (currentScroll + clientWidth >= scrollWidth) {
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        carousel.scrollBy({ left: clientWidth / 2, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    autoScrollRef.current = setInterval(scrollToNext, 4000);
    
    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, []);

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      {/* Background Pattern - Hidden on mobile */}
      <div className="absolute inset-0 opacity-5 hidden sm:block">
        <div className="absolute top-10 left-10 w-32 h-32 bg-cultural-orange rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-cultural-green rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-3 sm:mb-4 px-4">
            Top Places to Visit in Bastar
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Explore the most breathtaking destinations that showcase Bastar's natural beauty and cultural heritage
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 sm:-ml-3 md:-ml-4">
            {places.map((place, index) => (
              <CarouselItem key={index} className="pl-2 sm:pl-3 md:pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3">
                <Card className="group cursor-pointer touch-manipulation bg-card/80 backdrop-blur-sm border-2 border-transparent hover:border-accent/50 active:border-accent/70 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={place.image}
                        alt={place.name}
                        className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                        loading={index < 3 ? 'eager' : 'lazy'}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Rating Badge */}
                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-background/90 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full">
                        <span className="text-xs sm:text-sm font-semibold text-accent">★ {place.rating}</span>
                      </div>
                      
                      {/* Explore Button - always visible on mobile, appears on hover on desktop */}
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-500 transform translate-y-0 sm:translate-y-4 sm:group-hover:translate-y-0">
                        <Button 
                          variant="cultural" 
                          size="sm" 
                          className="w-full shadow-lg text-xs sm:text-sm h-auto min-h-[36px] sm:min-h-[40px] touch-manipulation"
                        >
                          Explore Now
                          <ArrowRight className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-4 sm:p-5 md:p-6">
                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-card-foreground mb-2 sm:mb-3 group-hover:text-accent transition-colors duration-300">
                        {place.name}
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2">
                        {place.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          <CarouselPrevious className="hidden md:flex -left-8 lg:-left-12 bg-primary/90 text-primary-foreground hover:bg-primary active:bg-primary/80 border-none shadow-lg touch-manipulation" />
          <CarouselNext className="hidden md:flex -right-8 lg:-right-12 bg-primary/90 text-primary-foreground hover:bg-primary active:bg-primary/80 border-none shadow-lg touch-manipulation" />
        </Carousel>

        {/* Mobile Navigation Hint */}
        <div className="flex justify-center mt-6 sm:mt-8 md:hidden">
          <p className="text-xs text-muted-foreground">Swipe to explore more places</p>
        </div>
      </div>
    </section>
  );
};

export default TopPlacesCarousel;