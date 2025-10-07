import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TopPlacesCarousel from "@/components/TopPlacesCarousel";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Camera, Car, HelpCircle, MessageCircle } from "lucide-react";

const Index = () => {
  const quickActions = [
    {
      title: "Plan Your Trip",
      description: "Get personalized itineraries for your Bastar adventure",
      icon: Calendar,
      href: "/plan-trip",
      color: "bg-primary"
    },
    {
      title: "Festival Calendar",
      description: "Join colorful tribal festivals and cultural celebrations",
      icon: Calendar,
      href: "/festivals",
      color: "bg-accent"
    },
    {
      title: "Photo Gallery",
      description: "Browse stunning visuals of Bastar's beauty",
      icon: Camera,
      href: "/gallery",
      color: "bg-cultural-orange"
    },
    {
      title: "Transportation",
      description: "Book reliable rides for comfortable travel",
      icon: Car,
      href: "/transport",
      color: "bg-tribal-brown"
    },
    {
      title: "Need Help?",
      description: "Get assistance and emergency contact information",
      icon: HelpCircle,
      href: "/help",
      color: "bg-earth-green"
    },
    {
      title: "Contact Us",
      description: "Reach out for inquiries and feedback",
      icon: MessageCircle,
      href: "/contact",
      color: "bg-primary"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TopPlacesCarousel />
      
      {/* Quick Actions Section */}
      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 px-4">
              Plan Your Perfect Bastar Journey
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Everything you need to explore and experience the magic of Bastar
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Link key={index} to={action.href} className="group touch-manipulation">
                  <div className="bg-card rounded-lg p-5 sm:p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 active:translate-y-0 border border-border min-h-[180px] sm:min-h-[200px] flex flex-col">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 ${action.color} rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform flex-shrink-0`}>
                      <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 flex-grow">
                      {action.description}
                    </p>
                    <div className="flex items-center text-primary group-hover:text-accent transition-colors mt-auto">
                      <span className="text-xs sm:text-sm font-medium">Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-accent rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 px-2">
              Ready to Explore Bastar?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Join thousands of travelers who have discovered the magic of Chhattisgarh's cultural heartland
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Button asChild size="lg" variant="secondary" className="text-base sm:text-lg px-6 sm:px-8 h-auto min-h-[44px] w-full sm:w-auto touch-manipulation">
                <Link to="/explore">
                  Start Exploring
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base sm:text-lg px-6 sm:px-8 h-auto min-h-[44px] w-full sm:w-auto bg-white/10 border-white/30 hover:bg-white/20 active:bg-white/25 touch-manipulation">
                <Link to="/plan-trip">
                  Plan Your Trip
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">Chलगुबे बस्तर</h3>
          <p className="text-sm sm:text-base text-primary-foreground/80 mb-3 sm:mb-4 px-4">
            Feel Bastar. Explore Beyond. • बस्तर को महसूस करें। आगे की खोज करें।
          </p>
          <p className="text-xs sm:text-sm text-primary-foreground/60 px-4">
            © 2024 Chalgubebastar.com. All rights reserved. Made with ❤️ for Bastar Tourism
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
