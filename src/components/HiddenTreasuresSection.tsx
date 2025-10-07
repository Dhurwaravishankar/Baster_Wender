import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, MapPin, Users, Heart } from "lucide-react";

const HiddenTreasuresSection = () => {
  const hiddenGems = [
    {
      id: 1,
      name: "Jharalawa Village",
      nameHi: "झरलावा गांव",
      location: "Dantewada",
      description: "Experience authentic tribal life and traditional pottery making",
      descriptionHi: "प्रामाणिक आदिवासी जीवन और पारंपरिक मिट्टी के बर्तन बनाने का अनुभव",
      rating: 4.9,
      reviews: 87,
      localSecret: "Home to the ancient art of Dokra metal casting",
      category: "Cultural Village"
    },
    {
      id: 2,
      name: "Fullpad Riverside",
      nameHi: "फुलपद नदी किनारे",
      location: "Dantewada",
      description: "Hidden riverside spot perfect for peaceful meditation and bird watching",
      descriptionHi: "शांतिपूर्ण ध्यान और पक्षी निरीक्षण के लिए छुपा हुआ नदी किनारे का स्थान",
      rating: 4.7,
      reviews: 54,
      localSecret: "Best fishing spot known only to locals",
      category: "Nature Retreat"
    },
    {
      id: 3,
      name: "Andawada Sacred Grove",
      nameHi: "अंडावाड़ा पवित्र वन",
      location: "Dantewada",
      description: "Ancient forest grove considered sacred by tribal communities",
      descriptionHi: "आदिवासी समुदायों द्वारा पवित्र माना जाने वाला प्राचीन वन उपवन",
      rating: 4.8,
      reviews: 39,
      localSecret: "Rare medicinal plants used in traditional healing",
      category: "Sacred Site"
    },
    {
      id: 4,
      name: "Gandesh Mandir",
      nameHi: "गंदेश मंदिर",
      location: "Barsoor",
      description: "Hidden ancient temple with unique architectural elements",
      descriptionHi: "अनूठे स्थापत्य तत्वों के साथ छुपा हुआ प्राचीन मंदिर",
      rating: 4.6,
      reviews: 72,
      localSecret: "Intricate carvings tell stories of local legends",
      category: "Heritage"
    },
    {
      id: 5,
      name: "Mama Banch Mandir",
      nameHi: "मामा बांच मंदिर",
      location: "Barsoor",
      description: "Secluded temple complex with stunning sunrise views",
      descriptionHi: "आश्चर्यजनक सूर्योदय दृश्यों के साथ एकांत मंदिर परिसर",
      rating: 4.5,
      reviews: 41,
      localSecret: "Perfect spot for photography during golden hour",
      category: "Spiritual"
    },
    {
      id: 6,
      name: "Nambi Waterfalls",
      nameHi: "नाम्बी जलप्रपात",
      location: "Bijapur",
      description: "Untouched waterfall accessible only through jungle trek",
      descriptionHi: "केवल जंगल ट्रेक के माध्यम से पहुंचा जा सकने वाला अछूता जलप्रपात",
      rating: 4.9,
      reviews: 23,
      localSecret: "Natural swimming pool with crystal clear water",
      category: "Adventure"
    },
    {
      id: 7,
      name: "Neelansari Caves",
      nameHi: "नीलांसरी गुफाएं",
      location: "Bijapur",
      description: "Ancient caves with prehistoric rock art and tribal paintings",
      descriptionHi: "प्रागैतिहासिक शैल कला और आदिवासी चित्रों के साथ प्राचीन गुफाएं",
      rating: 4.7,
      reviews: 31,
      localSecret: "Undocumented cave paintings over 2000 years old",
      category: "Archaeological"
    },
    {
      id: 8,
      name: "Lankapalli Village",
      nameHi: "लंकापल्ली गांव",
      location: "Bijapur",
      description: "Traditional weaving village known for authentic tribal textiles",
      descriptionHi: "प्रामाणिक आदिवासी वस्त्रों के लिए प्रसिद्ध पारंपरिक बुनाई गांव",
      rating: 4.6,
      reviews: 67,
      localSecret: "Last village maintaining ancient Gond weaving techniques",
      category: "Craft Village"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Cultural Village": case "Craft Village": return "🏘️";
      case "Nature Retreat": return "🌿";
      case "Sacred Site": case "Spiritual": return "🕉️";
      case "Heritage": return "🏛️";
      case "Adventure": return "🏔️";
      case "Archaeological": return "🗿";
      default: return "📍";
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Hidden Treasures by Locals
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-accent mb-4">
            स्थानीय लोगों के छुपे खजाने
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover secret spots and authentic experiences known only to local communities. 
            These hidden gems offer the true essence of Bastar's cultural and natural heritage.
          </p>
        </div>

        {/* Hidden Gems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hiddenGems.map((gem) => (
            <Card key={gem.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-card border-border/50">
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="text-2xl">{getCategoryIcon(gem.category)}</div>
                  <div className="flex items-center space-x-1 bg-muted/50 px-2 py-1 rounded-full">
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                    <span className="text-xs font-semibold text-foreground">{gem.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-1 line-clamp-1">{gem.name}</h3>
                <h4 className="text-sm font-semibold text-accent mb-2">{gem.nameHi}</h4>
                
                <div className="flex items-center space-x-1 text-xs text-muted-foreground mb-3">
                  <MapPin className="h-3 w-3" />
                  <span>{gem.location}</span>
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{gem.description}</p>
                <p className="text-xs text-muted-foreground/80 mb-3 italic line-clamp-1">{gem.descriptionHi}</p>

                {/* Local Secret */}
                <div className="bg-accent/10 border border-accent/20 rounded-md p-2 mb-3">
                  <div className="flex items-center space-x-1 mb-1">
                    <Heart className="h-3 w-3 text-accent" />
                    <span className="text-xs font-semibold text-accent">Local Secret</span>
                  </div>
                  <p className="text-xs text-foreground">{gem.localSecret}</p>
                </div>

                {/* Reviews */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>{gem.reviews} experiences</span>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {gem.category}
                  </span>
                </div>

                {/* Action Button */}
                <Button variant="explore" size="sm" className="w-full text-xs">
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

export default HiddenTreasuresSection;