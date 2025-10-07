import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Users, MapPin, Clock, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const TripPlannerSection = () => {
  const [selectedDays, setSelectedDays] = useState<number | null>(null);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [showItinerary, setShowItinerary] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const { toast } = useToast();

  const dayOptions = [2, 3, 5, 7, 10];
  const interests = [
    { id: "nature", label: "Nature", labelHi: "प्रकृति", icon: "🌿" },
    { id: "culture", label: "Culture", labelHi: "संस्कृति", icon: "🎭" },
    { id: "food", label: "Food", labelHi: "भोजन", icon: "🍽️" },
    { id: "festivals", label: "Festivals", labelHi: "त्योहार", icon: "🎉" },
    { id: "adventure", label: "Adventure", labelHi: "रोमांच", icon: "🏔️" },
    { id: "spiritual", label: "Spiritual", labelHi: "आध्यात्मिक", icon: "🕉️" }
  ];

  const handleInterestToggle = (interestId: string) => {
    setSelectedInterests(prev => 
      prev.includes(interestId) 
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const generateItinerary = () => {
    if (selectedDays && selectedInterests.length > 0) {
      setShowItinerary(true);
    }
  };

  const bookTrip = async () => {
    if (!selectedDays || selectedInterests.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please select trip duration and interests first.",
        variant: "destructive",
      });
      return;
    }

    setIsBooking(true);
    
    try {
      const tripData = {
        duration: selectedDays,
        interests: selectedInterests,
        itinerary: sampleItinerary[3 as keyof typeof sampleItinerary],
        destination: "Bastar Cultural Experience",
        startDate: new Date().toISOString().split('T')[0], // Today as placeholder
        endDate: new Date(Date.now() + selectedDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // End date based on duration
      };

      const { data, error } = await supabase.functions.invoke('book-trip', {
        body: {
          fullName: "Trip Planner User", // Placeholder - could be collected in a modal
          email: "user@example.com", // Placeholder
          phone: "123-456-7890", // Placeholder
          destination: tripData.destination,
          startDate: tripData.startDate,
          endDate: tripData.endDate,
          numberOfTravelers: 1, // Placeholder
          specialRequirements: `Duration: ${selectedDays} days, Interests: ${selectedInterests.join(', ')}`
        }
      });

      if (error) {
        throw error;
      }

      alert("Trip booked successfully!");
      
      toast({
        title: "Trip Booked Successfully! 🎉",
        description: `Your ${selectedDays}-day Bastar trip has been booked. Booking ID: ${data.bookingId}`,
      });

    } catch (error) {
      console.error('Booking error:', error);
      alert("Booking failed. Please try again.");
      
      toast({
        title: "Booking Failed",
        description: "There was an error booking your trip. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsBooking(false);
    }
  };

  const sampleItinerary = {
    3: [
      {
        day: 1,
        title: "Arrival & Cultural Immersion",
        activities: ["Check-in at local homestay", "Visit Danteshwari Temple", "Explore local Haat Bazaar", "Evening cultural program"]
      },
      {
        day: 2,
        title: "Natural Wonders",
        activities: ["Early morning visit to Chitrakote Waterfall", "Jungle safari at Kanger Valley", "Lunch with tribal family", "Sunset at hidden viewpoint"]
      },
      {
        day: 3,
        title: "Heritage & Departure",
        activities: ["Explore Barsur temple complex", "Traditional craft workshop", "Local cuisine tasting", "Departure with memories"]
      }
    ]
  };

  return (
    <section id="plan" className="py-8 sm:py-12 md:py-16 bg-gradient-to-r from-muted/30 to-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            Plan Your Trip
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-accent mb-3 sm:mb-4">
            अपनी यात्रा की योजना बनाएं
          </h3>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Let us create a personalized itinerary based on your interests and duration
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Trip Planner Form */}
          <Card className="border-border/50">
            <CardHeader className="pb-4 sm:pb-6">
              <CardTitle className="flex items-center space-x-2 text-foreground text-lg sm:text-xl">
                <CalendarDays className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                <span>Trip Wizard</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 sm:space-y-6">
              {/* Duration Selection */}
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-foreground mb-3">
                  How many days? / कितने दिन?
                </h4>
                <div className="flex flex-wrap gap-2">
                  {dayOptions.map((days) => (
                    <Button
                      key={days}
                      variant={selectedDays === days ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedDays(days)}
                      className="min-w-[60px] sm:min-w-[70px] text-sm sm:text-base"
                    >
                      {days} Days
                    </Button>
                  ))}
                </div>
              </div>

              {/* Interest Selection */}
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-foreground mb-3">
                  Areas of Interest / रुचि के क्षेत्र
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 sm:gap-3">
                  {interests.map((interest) => (
                    <div
                      key={interest.id}
                      onClick={() => handleInterestToggle(interest.id)}
                      className={`p-2.5 sm:p-3 rounded-lg border cursor-pointer transition-all duration-200 touch-manipulation ${
                        selectedInterests.includes(interest.id)
                          ? 'bg-accent text-accent-foreground border-accent'
                          : 'bg-card hover:bg-muted border-border'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-base sm:text-lg">{interest.icon}</span>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-medium truncate">{interest.label}</p>
                          <p className="text-[10px] sm:text-xs opacity-75 truncate">{interest.labelHi}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <Button 
                variant="cultural" 
                className="w-full"
                onClick={generateItinerary}
                disabled={!selectedDays || selectedInterests.length === 0}
              >
                Generate My Itinerary
              </Button>
            </CardContent>
          </Card>

          {/* Sample Itinerary */}
          {showItinerary && selectedDays && (
            <Card className="border-border/50">
              <CardHeader className="pb-4 sm:pb-6">
                <CardTitle className="flex items-center space-x-2 text-foreground text-lg sm:text-xl">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                  <span>Your {selectedDays}-Day Itinerary</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  {sampleItinerary[3 as keyof typeof sampleItinerary]?.map((day) => (
                    <div key={day.day} className="border border-border rounded-lg p-3 sm:p-4">
                      <div className="flex items-center space-x-2 mb-2 sm:mb-3">
                        <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs sm:text-sm">
                          Day {day.day}
                        </Badge>
                        <h4 className="font-semibold text-foreground text-sm sm:text-base">{day.title}</h4>
                      </div>
                      <ul className="space-y-1 sm:space-y-1.5">
                        {day.activities.map((activity, index) => (
                          <li key={index} className="flex items-start space-x-2 text-xs sm:text-sm text-muted-foreground">
                            <Clock className="h-3 w-3 text-accent mt-0.5 flex-shrink-0" />
                            <span className="break-words">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                  <Button 
                    variant="cultural" 
                    className="w-full h-10 sm:h-11 text-sm sm:text-base"
                    onClick={bookTrip}
                    disabled={isBooking}
                  >
                    {isBooking ? "Booking..." : "Book This Trip"}
                  </Button>
                  <Button variant="outline" className="w-full h-10 sm:h-11 text-sm sm:text-base">
                    Customize Further
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Default Info Card */}
          {!showItinerary && (
            <Card className="border-border/50 bg-gradient-to-br from-accent/5 to-primary/5">
              <CardContent className="p-6 sm:p-8 text-center">
                <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🗺️</div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">
                  Personalized Experience Awaits
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 px-2">
                  Select your preferences to get a customized itinerary featuring the best of Bastar
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                  <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <Star className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent flex-shrink-0" />
                    <span>Local Experiences</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent flex-shrink-0" />
                    <span>Expert Guides</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent flex-shrink-0" />
                    <span>Hidden Gems</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <CalendarDays className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent flex-shrink-0" />
                    <span>Flexible Timing</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};

export default TripPlannerSection;