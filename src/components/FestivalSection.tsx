import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { Calendar, MapPin, Users, Music, Download, Mail, Bell, Eye } from "lucide-react";

interface RegistrationFormData {
  fullName: string;
  email: string;
  mobile: string;
  participants: number;
  emergencyContact: string;
  consent: boolean;
}

interface NotificationFormData {
  name: string;
  email: string;
  phone?: string;
}

const FestivalSection = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [selectedFestival, setSelectedFestival] = useState<any>(null);
  
  const form = useForm<RegistrationFormData>({
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      participants: 1,
      emergencyContact: "",
      consent: false,
    },
  });

  const notificationForm = useForm<NotificationFormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });
  const festivals = [
    {
      id: 1,
      name: "Bastar Dussehra",
      nameHi: "बस्तर दशहरा",
      duration: "75 Days",
      timing: "July - October", 
      dates: "July 15 - October 2",
      location: "Jagdalpur",
      description: "World's longest Dussehra celebration with unique tribal traditions",
      descriptionHi: "अनूठी आदिवासी परंपराओं के साथ दुनिया का सबसे लंबा दशहरा उत्सव",
      highlights: ["Tribal rituals", "Traditional dances", "Royal processions", "Cultural performances"],
      status: "ongoing",
      registrationOpen: true,
      category: "Major Festival",
      fee: 599,
      image: "https://utsav.gov.in/public/uploads/event_cover_image/event_159/16522031181062255431.jpg",
      slug: "bastar-dussehra",
      interestedCount: 127
    },
    {
      id: 2,
      name: "Madai Festival",
      nameHi: "मड़ई उत्सव",
      duration: "3 Days",
      timing: "February - March",
      dates: "Coming Soon",
      location: "Various Villages",
      description: "Traditional tribal fair celebrating harvest and community bonding",
      descriptionHi: "फसल और सामुदायिक बंधन का जश्न मनाने वाला पारंपरिक आदिवासी मेला",
      highlights: ["Local crafts", "Traditional food", "Folk music", "Community gathering"],
      status: "upcoming",
      registrationOpen: false,
      category: "Cultural Fair",
      fee: 299,
      image: "https://www.savaari.com/blog/wp-content/uploads/2021/10/Bastar_Dussehra_01.jpeg",
      slug: "madai-festival",
      interestedCount: 93
    },
    {
      id: 3,
      name: "Goncha Festival",
      nameHi: "गोंचा पर्व",
      duration: "1 Day",
      timing: "August",
      dates: "Coming Soon",
      location: "Gond Villages",
      description: "Harvest festival of Gond tribe with traditional rituals",
      descriptionHi: "पारंपरिक अनुष्ठानों के साथ गोंड जनजाति का फसल उत्सव",
      highlights: ["Harvest celebration", "Gond traditions", "Sacred rituals", "Community feast"],
      status: "upcoming",
      registrationOpen: false,
      category: "Tribal Festival",
      fee: 199,
      image: "https://feeds.abplive.com/onecms/images/uploaded-images/2024/06/22/60653efe34a3c83f5718ffb5c859ec081719042686212743_original.jpg",
      slug: "goncha-festival",
      interestedCount: 67
    },
    {
      id: 4,
      name: "Fagun Madai",
      nameHi: "फागुन मड़ई",
      duration: "5 Days",
      timing: "March",
      dates: "March 10 - 14",
      location: "Dantewada",
      description: "Spring festival celebrating love, life, and tribal unity",
      descriptionHi: "प्रेम, जीवन और आदिवासी एकता का जश्न मनाने वाला वसंत उत्सव",
      highlights: ["Spring celebration", "Cultural exchange", "Traditional games", "Tribal art"],
      status: "ongoing",
      registrationOpen: true,
      category: "Seasonal Festival",
      fee: 399,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaNzNjBHPXWMQLADhA6V9qZqrBQLQFou6kIA&s",
      slug: "fagun-madai",
      interestedCount: 85
    },
    {
      id: 5,
      name: "Narayanpur Mahotsav",
      nameHi: "नारायणपुर महोत्सव",
      duration: "3 Days",
      timing: "December",
      dates: "December 5 - 7",
      location: "Narayanpur",
      description: "Cultural extravaganza showcasing tribal art, music, and dance",
      descriptionHi: "आदिवासी कला, संगीत और नृत्य का प्रदर्शन करने वाला सांस्कृतिक महोत्सव",
      highlights: ["Art exhibitions", "Music concerts", "Dance performances", "Craft workshops"],
      status: "ongoing",
      registrationOpen: true,
      category: "Art Festival",
      fee: 499,
      image: "https://www.specialholidays.com/blog/wp-content/uploads/2021/06/narayanpur-mela-chhatisgarh.jpg",
      slug: "narayanpur-mahotsav",
      interestedCount: 112
    },
    {
      id: 6,
      name: "Chakradhar Samaroh",
      nameHi: "चक्रधर समारोह",
      duration: "7 Days",
      timing: "January",
      dates: "Coming Soon",
      location: "Raigarh",
      description: "Classical music and dance festival honoring cultural heritage",
      descriptionHi: "सांस्कृतिक विरासत का सम्मान करने वाला शास्त्रीय संगीत और नृत्य उत्सव",
      highlights: ["Classical performances", "Master classes", "Cultural workshops", "Heritage talks"],
      status: "upcoming",
      registrationOpen: false,
      category: "Classical Arts",
      fee: 799,
      image: "https://tripsntrippers.com/wp-content/uploads/2023/09/Chakradhar-Samaroh-1024x576.png",
      slug: "chakradhar-samaroh",
      interestedCount: 58
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Major Festival": return "bg-accent text-accent-foreground";
      case "Cultural Fair": return "bg-cultural-orange text-white";
      case "Tribal Festival": return "bg-cultural-green text-white";
      case "Seasonal Festival": return "bg-primary text-primary-foreground";
      case "Art Festival": return "bg-cultural-brown text-white";
      case "Classical Arts": return "bg-secondary text-secondary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleRegistration = (festival: any) => {
    setSelectedFestival(festival);
    setIsRegistrationOpen(true);
  };

  const handleNotifyWhenOpen = (festival: any) => {
    setSelectedFestival(festival);
    setIsNotificationOpen(true);
  };

  const handleViewDetails = (festival: any) => {
    // Smooth scroll animation before navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      navigate(`/festivals/${festival.slug}`);
    }, 300);
  };

  const onSubmit = (data: RegistrationFormData) => {
    if (!selectedFestival) return;

    // Save registration data to localStorage
    const registrationData = {
      ...data,
      festival: selectedFestival.name,
      festivalId: selectedFestival.id,
      totalFee: selectedFestival.fee * data.participants,
      registrationDate: new Date().toISOString(),
      registrationId: `REG${Date.now()}`,
    };

    localStorage.setItem(`registration_${registrationData.registrationId}`, JSON.stringify(registrationData));

    // Show success toast
    toast({
      title: "Registration Successful!",
      description: `You have been registered for ${selectedFestival.name}. A confirmation email will be sent to ${data.email}.`,
    });

    // Generate and download PDF receipt (simulation)
    downloadPDFReceipt(registrationData);

    // Reset form and close modal
    form.reset();
    setIsRegistrationOpen(false);
  };

  const onNotificationSubmit = (data: NotificationFormData) => {
    if (!selectedFestival) return;

    // Save notification data to localStorage
    const notificationData = {
      ...data,
      festival: selectedFestival.name,
      festivalId: selectedFestival.id,
      submissionDate: new Date().toISOString(),
      notificationId: `NOTIFY${Date.now()}`,
    };

    const existingNotifications = JSON.parse(localStorage.getItem('festival_notifications') || '[]');
    existingNotifications.push(notificationData);
    localStorage.setItem('festival_notifications', JSON.stringify(existingNotifications));

    // Update interested count
    const updatedCount = selectedFestival.interestedCount + 1;
    
    toast({
      title: "Notification Saved!",
      description: `You'll be notified when ${selectedFestival.name} opens for registration. ${updatedCount} people are interested!`,
    });

    // Reset form and close modal
    notificationForm.reset();
    setIsNotificationOpen(false);
  };

  const downloadPDFReceipt = (registrationData: any) => {
    // Simulate PDF download
    const receiptContent = `
      Registration Receipt
      ==================
      
      Festival: ${registrationData.festival}
      Registration ID: ${registrationData.registrationId}
      Name: ${registrationData.fullName}
      Email: ${registrationData.email}
      Participants: ${registrationData.participants}
      Total Fee: ₹${registrationData.totalFee}
      Date: ${new Date(registrationData.registrationDate).toLocaleDateString()}
      
      Thank you for registering!
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${registrationData.registrationId}_receipt.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="festivals" className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Bastar Festival Calendar
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-accent mb-4">
            बस्तर त्योहार कैलेंडर
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Immerse yourself in the vibrant cultural celebrations that define the spirit of Bastar. 
            From ancient tribal rituals to modern cultural festivals, experience the soul of Chhattisgarh.
          </p>
        </div>

        {/* Festivals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {festivals.map((festival) => (
            <Card key={festival.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/50">
              {/* Festival Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={festival.image} 
                  alt={festival.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className={getCategoryColor(festival.category)}>
                    {festival.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  {festival.status === "ongoing" ? (
                    <Badge className="bg-green-500 text-white border-0 animate-pulse">
                      Open
                    </Badge>
                  ) : (
                    <Badge className="bg-orange-500 text-white border-0">
                      Coming Soon
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{festival.name}</h3>
                  <p className="text-sm opacity-90">{festival.nameHi}</p>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 text-accent" />
                    <span className="font-medium">{festival.dates}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span>{festival.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-accent">
                    <Users className="h-4 w-4" />
                    <span className="font-semibold">₹{festival.fee}/person</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{festival.description}</p>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="flex items-center space-x-1 mb-2">
                    <Music className="h-4 w-4 text-accent" />
                    <span className="text-sm font-semibold text-foreground">Highlights</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {festival.highlights.slice(0, 3).map((highlight, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                    {festival.highlights.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{festival.highlights.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  {/* View Details Button - Always Available */}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full hover:scale-105 transition-transform"
                    onClick={() => handleViewDetails(festival)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </Button>

                  {festival.status === "ongoing" ? (
                    <>
                      <Dialog open={isRegistrationOpen && selectedFestival?.id === festival.id} onOpenChange={setIsRegistrationOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="cultural" 
                            size="sm" 
                            className="w-full hover:scale-105 transition-transform"
                            onClick={() => handleRegistration(festival)}
                          >
                            <Users className="mr-2 h-4 w-4" />
                            Register to Join
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-center">
                              Register for {selectedFestival?.name}
                            </DialogTitle>
                          </DialogHeader>
                          <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                              <FormField
                                control={form.control}
                                name="fullName"
                                rules={{ required: "Full name is required" }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Enter your full name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              
                              <FormField
                                control={form.control}
                                name="email"
                                rules={{ 
                                  required: "Email is required",
                                  pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: "Invalid email address"
                                  }
                                }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Email Address</FormLabel>
                                    <FormControl>
                                      <Input type="email" placeholder="Enter your email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <FormField
                                control={form.control}
                                name="mobile"
                                rules={{ 
                                  required: "Mobile number is required",
                                  pattern: {
                                    value: /^[0-9]{10}$/,
                                    message: "Invalid mobile number"
                                  }
                                }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Mobile Number</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Enter 10-digit mobile number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <FormField
                                control={form.control}
                                name="participants"
                                rules={{ 
                                  required: "Number of participants is required",
                                  min: { value: 1, message: "At least 1 participant required" }
                                }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Number of Participants</FormLabel>
                                    <FormControl>
                                      <Input 
                                        type="number" 
                                        min="1" 
                                        placeholder="1" 
                                        {...field}
                                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <FormField
                                control={form.control}
                                name="emergencyContact"
                                rules={{ required: "Emergency contact is required" }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Emergency Contact</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Emergency contact number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              {/* Fee Information */}
                              <div className="bg-muted/50 p-4 rounded-lg">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium">Registration Fee:</span>
                                  <span className="text-sm">₹{selectedFestival?.fee} x {form.watch("participants") || 1}</span>
                                </div>
                                <div className="flex justify-between items-center font-bold">
                                  <span>Total Amount:</span>
                                  <span className="text-accent">₹{(selectedFestival?.fee || 0) * (form.watch("participants") || 1)}</span>
                                </div>
                              </div>

                              <FormField
                                control={form.control}
                                name="consent"
                                rules={{ required: "You must agree to continue" }}
                                render={({ field }) => (
                                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                      />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                      <FormLabel className="text-sm">
                                        I agree to follow festival rules and allow safety contact
                                      </FormLabel>
                                      <FormMessage />
                                    </div>
                                  </FormItem>
                                )}
                              />

                              <div className="flex gap-2">
                                <Button type="button" variant="outline" className="flex-1" onClick={() => setIsRegistrationOpen(false)}>
                                  Cancel
                                </Button>
                                <Button type="submit" className="flex-1 bg-cultural-green hover:bg-cultural-brown">
                                  <Mail className="mr-2 h-4 w-4" />
                                  Register & Pay
                                </Button>
                              </div>
                            </form>
                          </Form>
                        </DialogContent>
                      </Dialog>
                      
                    </>
                  ) : (
                    <>
                      <Dialog open={isNotificationOpen && selectedFestival?.id === festival.id} onOpenChange={setIsNotificationOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="secondary" 
                            size="sm" 
                            className="w-full hover:scale-105 transition-transform"
                            onClick={() => handleNotifyWhenOpen(festival)}
                          >
                            <Bell className="mr-2 h-4 w-4" />
                            Notify When Open
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-center">
                              Get Notified - {selectedFestival?.name}
                            </DialogTitle>
                          </DialogHeader>
                          <Form {...notificationForm}>
                            <form onSubmit={notificationForm.handleSubmit(onNotificationSubmit)} className="space-y-4">
                              <FormField
                                control={notificationForm.control}
                                name="name"
                                rules={{ required: "Name is required" }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Enter your name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              
                              <FormField
                                control={notificationForm.control}
                                name="email"
                                rules={{ 
                                  required: "Email is required",
                                  pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: "Invalid email address"
                                  }
                                }}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Email Address</FormLabel>
                                    <FormControl>
                                      <Input type="email" placeholder="Enter your email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <FormField
                                control={notificationForm.control}
                                name="phone"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Phone (Optional)</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Enter your phone number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <div className="pt-4">
                                <Button type="submit" className="w-full" variant="cultural">
                                  <Bell className="mr-2 h-4 w-4" />
                                  Notify Me
                                </Button>
                              </div>
                            </form>
                          </Form>
                          
                          <div className="text-center mt-4">
                            <p className="text-sm text-muted-foreground">
                              {selectedFestival?.interestedCount} people interested
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Don't Miss Any Celebration
              </h3>
              <p className="text-muted-foreground mb-6">
                Subscribe to our festival calendar and get notified about upcoming cultural events
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="cultural" className="min-w-[200px]">
                  Subscribe to Calendar
                </Button>
                <Button variant="outline" className="min-w-[200px]">
                  Download Festival Guide
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FestivalSection;