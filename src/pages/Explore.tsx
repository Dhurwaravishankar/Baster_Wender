import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Camera, Mountain, Building, Sparkles, TreePine, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import chitrakoteHero from "@/assets/chitrakote-hero.jpg";
import danteshwariTemple from "@/assets/danteshwari-temple.jpg";
import kangerValley from "@/assets/kanger-valley.jpg";
import barsurTemples from "@/assets/barsur-temples.jpg";
import haatBazaar from "@/assets/haat-bazaar.jpg";

// Interactive Star Rating Component
const InteractiveStarRating = ({ 
  locationId, 
  initialRating, 
  totalVisitors, 
  userRating, 
  onRatingChange 
}: {
  locationId: number;
  initialRating: number;
  totalVisitors: number;
  userRating?: number;
  onRatingChange: (locationId: number, rating: number) => void;
}) => {
  const [hoveredStar, setHoveredStar] = useState(0);
  
  const handleStarClick = (rating: number) => {
    onRatingChange(locationId, rating);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className="focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-sm transition-all duration-200"
            onMouseEnter={() => setHoveredStar(star)}
            onMouseLeave={() => setHoveredStar(0)}
            onClick={() => handleStarClick(star)}
            aria-label={`Rate ${star} stars`}
          >
            <Star 
              className={`h-5 w-5 transition-colors duration-200 ${
                star <= (hoveredStar || userRating || 0) 
                  ? 'fill-yellow-400 text-yellow-400 hover:scale-110' 
                  : 'text-muted-foreground hover:text-yellow-300'
              }`}
            />
          </button>
        ))}
      </div>
      <div className="text-xs text-muted-foreground">
        Rated {initialRating} by {totalVisitors} visitors
        {userRating && (
          <span className="text-accent font-medium ml-2">
            (You rated: {userRating})
          </span>
        )}
      </div>
    </div>
  );
};

const Explore = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");
  const [userRatings, setUserRatings] = useState<{[key: number]: number}>({});
  const [isLoading, setIsLoading] = useState(false);

  const filterTabs = [
    { label: "All", icon: Mountain },
    { label: "Nature", icon: TreePine },
    { label: "History", icon: Building },
    { label: "Spiritual", icon: Sparkles },
    { label: "Hidden Gems", icon: Camera }
  ];

  const locations = [
    {
      id: 1,
      name: "Chitrakote Waterfall",
      image: chitrakoteHero,
      description: "India's Niagara Falls with stunning natural beauty and panoramic views perfect for photography",
      rating: 4.8,
      totalVisitors: 340,
      category: "Nature",
      highlights: ["Monsoon season best", "Photography spot", "Boating available"],
      isVerified: true
    },
    {
      id: 2,
      name: "Danteshwari Temple",
      image: danteshwariTemple,
      description: "Ancient temple dedicated to Goddess Danteshwari, spiritual center of Bastar region",
      rating: 4.7,
      totalVisitors: 280,
      category: "Spiritual",
      highlights: ["52 Shakti Peethas", "Religious significance", "Historical architecture"],
      isVerified: true
    },
    {
      id: 3,
      name: "Kanger Valley National Park",
      image: kangerValley,
      description: "Biodiversity hotspot with limestone caves, waterfalls and exotic wildlife in pristine forest",
      rating: 4.6,
      totalVisitors: 156,
      category: "Nature",
      highlights: ["Tiger reserve", "Limestone caves", "Tribal villages"],
      isVerified: true
    },
    {
      id: 4,
      name: "Barsur - Land of 147 Temples",
      image: barsurTemples,
      description: "Historical town with ancient temples showcasing remarkable 12th century architecture",
      rating: 4.5,
      totalVisitors: 89,
      category: "History",
      highlights: ["12th century temples", "Archaeological marvel", "Ganga temple"],
      isVerified: true
    },
    {
      id: 5,
      name: "Haat Bazaar",
      image: haatBazaar,
      description: "Traditional weekly market showcasing authentic tribal crafts, food and cultural experiences",
      rating: 4.4,
      totalVisitors: 124,
      category: "Hidden Gems",
      highlights: ["Tribal crafts", "Local food", "Cultural experience"],
      isVerified: true
    },
    {
      id: 6,
      name: "Jharalawa Village",
      image: chitrakoteHero,
      description: "Hidden gem offering authentic tribal lifestyle and pristine nature untouched by modernization",
      rating: 4.9,
      totalVisitors: 45,
      category: "Hidden Gems",
      highlights: ["Untouched beauty", "Local hospitality", "Traditional lifestyle"],
      isVerified: false
    },
    {
      id: 7,
      name: "Tirathgarh Waterfall",
      image: kangerValley,
      description: "Multi-tiered waterfall cascading through rocky terrain creating a mesmerizing natural spectacle",
      rating: 4.3,
      totalVisitors: 67,
      category: "Nature",
      highlights: ["Multi-tier cascade", "Trekking trail", "Natural pools"],
      isVerified: true
    },
    {
      id: 8,
      name: "Bastar Palace Museum",
      image: barsurTemples,
      description: "Former royal palace showcasing the rich history and artifacts of Bastar's royal heritage",
      rating: 4.2,
      totalVisitors: 93,
      category: "History",
      highlights: ["Royal artifacts", "Architecture", "Museum tours"],
      isVerified: true
    }
  ];

  // Filter locations based on active filter
  const filteredLocations = locations.filter(location => 
    activeFilter === "All" || location.category === activeFilter
  );

  // Handle filter change with loading animation
  const handleFilterChange = (filter: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setActiveFilter(filter);
      setIsLoading(false);
    }, 300);
  };

  // Handle rating change
  const handleRatingChange = (locationId: number, rating: number) => {
    setUserRatings(prev => ({
      ...prev,
      [locationId]: rating
    }));
    
    // Here you would typically send the rating to your backend
    console.log(`User rated location ${locationId} with ${rating} stars`);
  };

  // Handle explore more click
  const handleExploreMore = (locationId: number) => {
    navigate(`/location/${locationId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header with tribal patterns */}
      <section className="relative bg-gradient-to-br from-cultural-green/10 via-primary/5 to-cultural-orange/10 py-20 overflow-hidden">
        {/* Tribal pattern background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-20 h-20 border-2 border-accent rotate-45"></div>
          <div className="absolute top-32 right-20 w-16 h-16 border-2 border-cultural-orange rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-cultural-green transform rotate-12"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
              Explore Bastar
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Discover the enchanting beauty of Chhattisgarh's cultural heartland through interactive exploration
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-gradient-to-r from-muted/20 to-muted/10 sticky top-16 z-10 backdrop-blur-sm border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {filterTabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeFilter === tab.label;
              
              return (
                <Button
                  key={tab.label}
                  variant={isActive ? "default" : "outline"}
                  size="lg"
                  className={`flex items-center gap-2 transition-all duration-300 ${
                    isActive 
                      ? 'bg-primary hover:bg-primary-hover shadow-lg scale-105' 
                      : 'hover:bg-accent/10 hover:scale-105 hover:border-accent'
                  }`}
                  onClick={() => handleFilterChange(tab.label)}
                  disabled={isLoading}
                >
                  <IconComponent className={`h-5 w-5 ${isActive ? 'animate-pulse' : ''}`} />
                  {tab.label}
                  {tab.label !== "All" && (
                    <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs">
                      {locations.filter(loc => loc.category === tab.label).length}
                    </Badge>
                  )}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted rounded-lg h-80"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredLocations.map((location, index) => (
                <Card 
                  key={location.id} 
                  className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-accent/20 bg-card/80 backdrop-blur-sm animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image with overlay and badges */}
                  <div className="relative overflow-hidden">
                    <img
                      src={location.image}
                      alt={location.name}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    {/* Tribal pattern overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/40 transition-all duration-300"></div>
                    
                    {/* Category Badge */}
                    <Badge className="absolute top-4 left-4 bg-primary/90 text-primary-foreground shadow-lg border border-white/20">
                      {location.category}
                    </Badge>
                    
                    {/* Verified Badge */}
                    {location.isVerified && (
                      <div className="absolute top-4 right-4 bg-cultural-green/90 text-white px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <CheckCircle className="h-3 w-3" />
                        <span className="text-xs font-medium">Verified</span>
                      </div>
                    )}
                  </div>
                  
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {location.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {location.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    {/* Interactive Star Rating */}
                    <InteractiveStarRating
                      locationId={location.id}
                      initialRating={location.rating}
                      totalVisitors={location.totalVisitors}
                      userRating={userRatings[location.id]}
                      onRatingChange={handleRatingChange}
                    />
                    
                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {location.highlights.map((highlight, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="text-xs bg-muted/50 hover:bg-accent/20 transition-colors duration-200 cursor-default"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Explore Button */}
                    <Button 
                      className="w-full group/btn bg-cultural-green hover:bg-cultural-brown text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      onClick={() => handleExploreMore(location.id)}
                    >
                      <MapPin className="h-4 w-4 mr-2 group-hover/btn:animate-bounce" />
                      Explore More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {/* No results message */}
          {!isLoading && filteredLocations.length === 0 && (
            <div className="text-center py-20">
              <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-2">No locations found</h3>
              <p className="text-muted-foreground">Try selecting a different category to explore more places.</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground relative overflow-hidden">
        {/* Tribal pattern background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border-4 border-white rotate-45"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border-4 border-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl md:text-2xl mb-10 text-primary-foreground/90 max-w-3xl mx-auto">
            Let us help you plan the perfect Bastar adventure with personalized itineraries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              className="bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              onClick={() => navigate('/plan-trip')}
            >
              Plan Your Trip
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              onClick={() => navigate('/contact')}
            >
              Contact Local Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Explore;