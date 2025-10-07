import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, MapPin, Clock } from "lucide-react";
import chitrakotefalls from "@/assets/chitrakote-hero.jpg";
import danteshwariTemple from "@/assets/danteshwari-temple.jpg";
import kangerValley from "@/assets/kanger-valley.jpg";
import barsurTemples from "@/assets/barsur-temples.jpg";
import haatBazaar from "@/assets/haat-bazaar.jpg";

const TopPlacesSection = () => {
  const places = [
    {
      id: 1,
      name: "Chitrakote Waterfall",
      nameHi: "चित्रकोट जलप्रपात",
      description: "India's widest waterfall, known as the 'Niagara of India'",
      descriptionHi: "भारत का सबसे चौड़ा जलप्रपात, 'भारत का नियाग्रा' के नाम से प्रसिद्ध",
      image: chitrakotefalls,
      rating: 4.8,
      bestTime: "Oct-Mar",
      category: "Nature"
    },
    {
      id: 2,
      name: "Danteshwari Temple",
      nameHi: "दंतेश्वरी मंदिर",
      description: "Ancient 14th-century temple dedicated to Goddess Danteshwari",
      descriptionHi: "देवी दंतेश्वरी को समर्पित 14वीं सदी का प्राचीन मंदिर",
      image: danteshwariTemple,
      rating: 4.7,
      bestTime: "Year Round",
      category: "Spiritual"
    },
    {
      id: 3,
      name: "Kanger Valley National Park",
      nameHi: "कांगेर घाटी राष्ट्रीय उद्यान",
      description: "Dense forest sanctuary with unique wildlife and caves",
      descriptionHi: "अनोखे वन्यजीवों और गुफाओं के साथ घना वन अभयारण्य",
      image: kangerValley,
      rating: 4.6,
      bestTime: "Nov-Feb",
      category: "Wildlife"
    },
    {
      id: 4,
      name: "Barsur Temple Complex",
      nameHi: "बारसूर मंदिर परिसर",
      description: "Land of 147 ancient temples with remarkable architecture",
      descriptionHi: "उल्लेखनीय वास्तुकला के साथ 147 प्राचीन मंदिरों की भूमि",
      image: barsurTemples,
      rating: 4.5,
      bestTime: "Oct-Mar",
      category: "Heritage"
    },
    {
      id: 5,
      name: "Haat Bazaar",
      nameHi: "हाट बाजार",
      description: "Traditional tribal marketplace showcasing authentic crafts",
      descriptionHi: "प्रामाणिक शिल्प प्रदर्शित करने वाला पारंपरिक आदिवासी बाजार",
      image: haatBazaar,
      rating: 4.4,
      bestTime: "Year Round",
      category: "Culture"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Nature": return "bg-cultural-green text-white";
      case "Spiritual": return "bg-accent text-white";
      case "Wildlife": return "bg-cultural-brown text-white";
      case "Heritage": return "bg-primary text-white";
      case "Culture": return "bg-cultural-orange text-white";
      default: return "bg-muted text-foreground";
    }
  };

  return (
    <section id="top-places" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Top Places to Visit
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-4">
            देखने योग्य शीर्ष स्थान
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most enchanting destinations that showcase the natural beauty, 
            spiritual heritage, and cultural richness of Bastar
          </p>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {places.map((place) => (
            <Card key={place.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-border/50">
              <div className="relative overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(place.category)}`}>
                    {place.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 px-2 py-1 rounded-full flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-xs font-semibold text-foreground">{place.rating}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-1">{place.name}</h3>
                <h4 className="text-lg font-semibold text-accent mb-3">{place.nameHi}</h4>
                <p className="text-muted-foreground mb-4 line-clamp-2">{place.description}</p>
                <p className="text-sm text-muted-foreground/80 mb-4 italic">{place.descriptionHi}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Best: {place.bestTime}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-accent">
                    <MapPin className="h-4 w-4" />
                    <span>Explore</span>
                  </div>
                </div>

                <Button variant="explore" className="w-full group-hover:bg-cultural-orange transition-colors">
                  Click to Explore
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopPlacesSection;