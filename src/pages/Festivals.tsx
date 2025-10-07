import Navbar from "@/components/Navbar";
import FestivalSection from "@/components/FestivalSection";

const Festivals = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header */}
      <section className="relative bg-gradient-to-r from-primary/20 to-accent/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Bastar Festivals
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the vibrant culture and traditions of tribal Bastar
            </p>
          </div>
        </div>
      </section>

      <FestivalSection />
    </div>
  );
};

export default Festivals;