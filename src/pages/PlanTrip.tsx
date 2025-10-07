import Navbar from "@/components/Navbar";
import TripPlannerSection from "@/components/TripPlannerSection";

const PlanTrip = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header */}
      <section className="relative bg-gradient-to-r from-primary/20 to-accent/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Plan Your Trip
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Create the perfect Bastar itinerary tailored to your interests and schedule
            </p>
          </div>
        </div>
      </section>

      <TripPlannerSection />
    </div>
  );
};

export default PlanTrip;