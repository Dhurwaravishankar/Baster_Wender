import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ArrowRight, Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import heroImage from "@/assets/chitrakote-hero.jpg";
import kangerValley from "@/assets/kanger-valley.jpg";
import danteshwariTemple from "@/assets/danteshwari-temple.jpg";
import barsurTemples from "@/assets/barsur-temples.jpg";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const goToExplore = () => {
    navigate('/explore');
  };

  // Mixed media slides (images and videos)
  const slides = [
    {
      type: 'image',
      src: heroImage,
      alt: 'Chitrakote Waterfall - Pride of Bastar'
    },
    {
      type: 'video',
      // src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      fallbackImage: kangerValley,
      alt: 'Tribal Dance Performance'
    },
    {
      type: 'image', 
      src: kangerValley,
      alt: 'Kanger Valley National Park'
    },
    {
      type: 'image',
      src: danteshwariTemple,
      alt: 'Danteshwari Temple'
    },
    {
      type: 'video',
      // src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      fallbackImage: barsurTemples,
      alt: 'Aerial View of Bastar Forest'
    },
    {
      type: 'image',
      src: barsurTemples,
      alt: 'Ancient Barsur Temples'
    }
  ];

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const videoClips = [
    {
      title: "Tribal Dance Performances",
      description: "Experience the vibrant culture of Bastar through traditional Gond and Maria tribal dances",
      videoUrl: "https://player.vimeo.com/video/76979871?autoplay=1&loop=1&muted=1"
    },
    {
      title: "Bastar Craft Making",
      description: "Watch artisans create beautiful handicrafts using age-old techniques",
      videoUrl: "https://player.vimeo.com/video/76979871?autoplay=1&loop=1&muted=1"
    },
    {
      title: "Tourist Experiences",
      description: "See how visitors fall in love with Bastar's natural beauty",
      // videoUrl: "https://player.vimeo.com/video/76979871?autoplay=1&loop=1&muted=1"
    },
    {
      title: "Local Food & Festivals",
      description: "Taste authentic tribal cuisine and join colorful local celebrations",
      // videoUrl: "https://player.vimeo.com/video/76979871?autoplay=1&loop=1&muted=1"
      src:"https://img.etimg.com/photo/msid-70569491,imgsize-115587/MATCHINGSTEPS%3ATheBison-HornMariatribeisrenownedfortheirspectacularceremonialdancing.jpg"
    }
  ];

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Slideshow Background */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {slide.type === 'image' ? (
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            ) : (
              <>
                <video
                  src={slide.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to image if video fails to load
                    const target = e.target as HTMLVideoElement;
                    target.style.display = 'none';
                    const fallbackImg = target.nextElementSibling as HTMLImageElement;
                    if (fallbackImg) {
                      fallbackImg.style.display = 'block';
                    }
                  }}
                />
                <img
                  src={slide.fallbackImage}
                  alt={slide.alt}
                  className="w-full h-full object-cover hidden"
                />
              </>
            )}
          </div>
        ))}
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30"></div>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-20 p-2 sm:p-3 bg-black/30 text-white rounded-full hover:bg-black/50 active:bg-black/60 transition-all duration-300 backdrop-blur-sm touch-manipulation"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-20 p-2 sm:p-3 bg-black/30 text-white rounded-full hover:bg-black/50 active:bg-black/60 transition-all duration-300 backdrop-blur-sm touch-manipulation"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-16 sm:bottom-20 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 touch-manipulation ${
              index === currentSlide ? 'bg-white' : 'bg-white/40 hover:bg-white/60 active:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-2 sm:mb-4 leading-tight">
          <span className="block text-accent mb-2 sm:mb-4">Chलगुंबे बस्तर</span>
        </h1>
        
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
          <span className="block text-accent-foreground mb-1 sm:mb-2">Feel Bastar.</span>
          <span className="block">Explore Beyond.</span>
        </h2>
        
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
          Discover the hidden gems, rich culture, and natural wonders of Chhattisgarh's most enchanting destination
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-4">
          <Button 
            variant="cultural" 
            size="lg"
            onClick={goToExplore}
            className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 h-auto min-h-[44px] w-full sm:w-auto sm:min-w-[200px] transition-all duration-300 hover:scale-105 hover:shadow-lg touch-manipulation"
          >
            Start Exploring
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          
          <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="lg"
                className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 h-auto min-h-[44px] w-full sm:w-auto sm:min-w-[200px] bg-white/10 text-white border-white/30 hover:bg-white/20 active:bg-white/25 transition-all duration-300 hover:scale-105 hover:shadow-lg backdrop-blur-sm touch-manipulation"
              >
                <Play className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Watch Stories
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl w-[95vw] sm:w-full h-[85vh] sm:h-[80vh] p-0 bg-background/95 backdrop-blur-md">
              <div className="relative h-full">
                <button
                  onClick={() => setIsVideoOpen(false)}
                  className="absolute top-2 right-2 sm:top-4 sm:right-4 z-50 p-2 sm:p-2.5 bg-primary/80 text-primary-foreground rounded-full hover:bg-primary active:bg-primary/90 transition-colors touch-manipulation"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                
                <div className="p-4 sm:p-6 h-full overflow-y-auto">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary mb-4 sm:mb-6 text-center">Stories from Bastar</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {videoClips.map((clip, index) => (
                      <div key={index} className="bg-card rounded-lg overflow-hidden shadow-lg">
                        <div className="aspect-video">
                          <iframe
                            src={clip.videoUrl}
                            className="w-full h-full"
                            frameBorder="0"
                            allow="autoplay; fullscreen; picture-in-picture"
                            allowFullScreen
                            title={clip.title}
                          ></iframe>
                        </div>
                        <div className="p-3 sm:p-4">
                          <h4 className="text-sm sm:text-base font-semibold text-card-foreground mb-1 sm:mb-2">{clip.title}</h4>
                          <p className="text-xs sm:text-sm text-muted-foreground">{clip.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Scroll Indicator - Hidden on mobile */}
        <div className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 sm:h-3 bg-white/70 rounded-full mt-1.5 sm:mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Decorative Elements - Hidden on mobile and tablet */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-pulse hidden xl:block"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-cultural-orange/20 rounded-full blur-xl animate-pulse hidden xl:block"></div>
    </section>
  );
};

export default HeroSection;