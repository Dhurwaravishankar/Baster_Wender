import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Car, 
  Users, 
  MapPin, 
  Clock, 
  Star, 
  Phone, 
  Calendar,
  CreditCard,
  Download,
  CheckCircle,
  Fuel,
  Shield
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TransportSection = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    time: "",
    passengers: "1",
    specialRequests: ""
  });
  const { toast } = useToast();

  const vehicles = [
    {
      id: 1,
      name: "Van",
      nameHi: "वैन",
      image: "https://5.imimg.com/data5/DL/MN/GLADMIN-24552069/omni.jpg",
      capacity: "3 passengers",
      fareRange: "₹10-15 per km",
      rating: 4.2,
      driverRating: 4.0,
      features: ["Local transport", "City rides", "Quick booking"],
      description: "Perfect for short distance city travel",
      availability: "24/7",
      type: "economy"
    },
    {
      id: 2,
      name: "Jeep/SUV",
      nameHi: "जीप/एसयूवी",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKt1xKldbamrX2lp5TneHGergWlpO4KMXZ2Q&s",
      capacity: "6-7 passengers",
      fareRange: "₹18-25 per km",
      rating: 4.6,
      driverRating: 4.4,
      features: ["4WD capable", "Jungle safari", "Mountain roads", "AC available"],
      description: "Ideal for adventure trips and rough terrain",
      availability: "6 AM - 10 PM",
      type: "adventure"
    },
    {
      id: 3,
      name: "Scorpio/Bolero",
      nameHi: "स्कॉर्पियो/बोलेरो",
      image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Mahindra-Scorpio-2002-2013/3929/1561712061695/front-left-side-47.jpg?impolicy=resize&imwidth=420",
      capacity: "7-8 passengers",
      fareRange: "₹20-30 per km",
      rating: 4.7,
      driverRating: 4.5,
      features: ["Group travel", "Luggage space", "Comfortable seating", "AC"],
      description: "Best for group tours and long distance travel",
      availability: "24/7",
      type: "premium"
    },
    {
      id: 4,
      name: "Taxi/Sedan",
      nameHi: "टैक्सी/सेडान",
      image: "https://t4.ftcdn.net/jpg/06/72/18/99/360_F_672189975_VfEVgeG464mv0RMlZVqCj2aAJfZ0Xcqs.jpg",
      capacity: "4 passengers",
      fareRange: "₹15-22 per km",
      rating: 4.5,
      driverRating: 4.3,
      features: ["Comfortable ride", "AC", "City to city", "Airport transfer"],
      description: "Comfortable for small groups and business travel",
      availability: "24/7",
      type: "comfort"
    },
    {
      id: 5,
      name: "Bus/Minibus",
      nameHi: "बस/मिनीबस",
      image: "https://cdn.motorfloor.com/vehicles/bus/eicher-1050c-starline-16-seater.jpg",
      capacity: "12-20 passengers",
      fareRange: "₹25-40 per km",
      rating: 4.3,
      driverRating: 4.1,
      features: ["Large groups", "Tour packages", "Long distance", "Luggage space"],
      description: "Perfect for large groups and extended tours",
      availability: "6 AM - 11 PM",
      type: "group"
    },
    {
      id: 6,
      name: "Bike/Motorcycle",
      nameHi: "बाइक/मोटरसाइकिल",
      image: "https://cdn.bikedekho.com/processedimages/honda/shine-100/source/shine-10068a70ce677e56.jpg",
      capacity: "2 passengers",
      fareRange: "₹8-12 per km",
      rating: 4.1,
      driverRating: 3.9,
      features: ["Quick travel", "Traffic easy", "Economical", "Solo/couple"],
      description: "Fast and economical for short trips",
      availability: "6 AM - 10 PM",
      type: "economy"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "economy": return "bg-green-100 text-green-800";
      case "comfort": return "bg-blue-100 text-blue-800";
      case "adventure": return "bg-orange-100 text-orange-800";
      case "premium": return "bg-purple-100 text-purple-800";
      case "group": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleBooking = (vehicle: any) => {
    setSelectedVehicle(vehicle);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Booking Confirmed!",
      description: `Your ${selectedVehicle.name} has been booked. Driver will contact you soon.`,
    });
    // Reset form
    setBookingData({
      name: "",
      phone: "",
      pickup: "",
      destination: "",
      date: "",
      time: "",
      passengers: "1",
      specialRequests: ""
    });
    setSelectedVehicle(null);
  };

  const handlePayment = () => {
    toast({
      title: "Payment Successful!",
      description: "Your booking is confirmed. Receipt will be sent to your email.",
    });
  };

  return (
    <section id="transport" className="py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Transport Services
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-accent mb-4">
            परिवहन सेवाएं
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Book reliable and comfortable transportation for your Bastar journey. From auto rickshaws to luxury SUVs, we have options for every need and budget.
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {vehicles.map((vehicle) => (
            <Card key={vehicle.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                  <Badge className={getTypeColor(vehicle.type)}>
                    {vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge className="bg-black/70 text-white flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{vehicle.rating}</span>
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-1">{vehicle.name}</h3>
                  <h4 className="text-lg font-medium text-accent mb-2">{vehicle.nameHi}</h4>
                  <p className="text-sm text-muted-foreground">{vehicle.description}</p>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-accent" />
                      <span>{vehicle.capacity}</span>
                    </div>
                    <span className="font-bold text-accent">{vehicle.fareRange}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-accent" />
                      <span>{vehicle.availability}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs">Driver: {vehicle.driverRating}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {vehicle.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="cultural" 
                      className="w-full"
                      onClick={() => handleBooking(vehicle)}
                    >
                      <Car className="mr-2 h-4 w-4" />
                      Book Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="flex items-center space-x-2">
                        <Car className="h-5 w-5 text-accent" />
                        <span>Book {vehicle.name}</span>
                      </DialogTitle>
                    </DialogHeader>
                    
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">Full Name</label>
                          <Input
                            name="name"
                            placeholder="Your full name"
                            value={bookingData.name}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Phone Number</label>
                          <Input
                            name="phone"
                            placeholder="+91 9999999999"
                            value={bookingData.phone}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">Pickup Location</label>
                          <Input
                            name="pickup"
                            placeholder="Enter pickup address"
                            value={bookingData.pickup}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Destination</label>
                          <Input
                            name="destination"
                            placeholder="Enter destination"
                            value={bookingData.destination}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-sm font-medium">Date</label>
                          <Input
                            name="date"
                            type="date"
                            value={bookingData.date}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Time</label>
                          <Input
                            name="time"
                            type="time"
                            value={bookingData.time}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Passengers</label>
                          <Input
                            name="passengers"
                            type="number"
                            min="1"
                            max={vehicle.capacity.split(' ')[0]}
                            value={bookingData.passengers}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium">Special Requests</label>
                        <Textarea
                          name="specialRequests"
                          placeholder="Any special requirements or requests..."
                          rows={3}
                          value={bookingData.specialRequests}
                          onChange={handleInputChange}
                        />
                      </div>

                      {/* Booking Summary */}
                      <Card className="bg-muted/50">
                        <CardContent className="p-4">
                          <h4 className="font-semibold mb-2">Booking Summary</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Vehicle:</span>
                              <span className="font-medium">{vehicle.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Capacity:</span>
                              <span>{vehicle.capacity}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Fare Range:</span>
                              <span className="font-medium text-accent">{vehicle.fareRange}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t">
                              <span className="font-medium">Estimated Total:</span>
                              <span className="font-bold text-lg text-accent">₹500-800</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <div className="flex space-x-3">
                        <Button type="submit" variant="cultural" className="flex-1">
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Confirm Booking
                        </Button>
                        <Button 
                          type="button" 
                          variant="outline" 
                          className="flex-1"
                          onClick={handlePayment}
                        >
                          <CreditCard className="mr-2 h-4 w-4" />
                          Pay Now
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transport Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center border-border/50">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Verified Drivers</h4>
              <p className="text-sm text-muted-foreground">All drivers are background verified and licensed</p>
            </CardContent>
          </Card>

          <Card className="text-center border-border/50">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">24/7 Available</h4>
              <p className="text-sm text-muted-foreground">Round the clock booking and support service</p>
            </CardContent>
          </Card>

          <Card className="text-center border-border/50">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Fuel className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Fuel Included</h4>
              <p className="text-sm text-muted-foreground">No hidden charges, fuel costs included in fare</p>
            </CardContent>
          </Card>

          <Card className="text-center border-border/50">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Digital Receipt</h4>
              <p className="text-sm text-muted-foreground">Get instant PDF receipts for all bookings</p>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <Card className="max-w-2xl mx-auto bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-3">
              Need Help with Booking?
            </h3>
            <p className="text-muted-foreground mb-6">
              Call our transport helpline for immediate assistance or custom requirements
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="cultural" className="min-w-[200px]">
                <Phone className="mr-2 h-4 w-4" />
                Call +91-7782-226677
              </Button>
              <Button variant="outline" className="min-w-[200px]">
                <Calendar className="mr-2 h-4 w-4" />
                Book Multi-Day Trip
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TransportSection;