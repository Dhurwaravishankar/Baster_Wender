import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Shield, 
  Hospital, 
  Car, 
  HelpCircle,
  Send,
  AlertTriangle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const emergencyContacts = [
    {
      category: "Police",
      categoryHi: "पुलिस",
      contacts: [
        { label: "Jagdalpur Police", number: "07782-222100", available: "24/7" },
        { label: "Dantewada Police", number: "07818-242100", available: "24/7" },
        { label: "Tourist Helpline", number: "07782-223456", available: "24/7" }
      ],
      icon: Shield,
      color: "bg-blue-500"
    },
    {
      category: "Medical",
      categoryHi: "चिकित्सा",
      contacts: [
        { label: "District Hospital Jagdalpur", number: "07782-222108", available: "24/7" },
        { label: "Maharani Hospital", number: "07782-225566", available: "24/7" },
        { label: "Emergency Ambulance", number: "108", available: "24/7" }
      ],
      icon: Hospital,
      color: "bg-red-500"
    },
    {
      category: "Transport",
      categoryHi: "परिवहन",
      contacts: [
        { label: "Bus Station Jagdalpur", number: "07782-224455", available: "6 AM - 10 PM" },
        { label: "Railway Enquiry", number: "131", available: "24/7" },
        { label: "Taxi Services", number: "07782-226677", available: "24/7" }
      ],
      icon: Car,
      color: "bg-green-500"
    },
    {
      category: "Tourist Help",
      categoryHi: "पर्यटक सहायता",
      contacts: [
        { label: "Tourist Information Center", number: "07782-223344", available: "9 AM - 6 PM" },
        { label: "Guide Association", number: "07782-225511", available: "8 AM - 8 PM" },
        { label: "Emergency Tourist Line", number: "1363", available: "24/7" }
      ],
      icon: HelpCircle,
      color: "bg-orange-500"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your feedback. We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact & Help
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-accent mb-4">
            संपर्क और सहायता
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your safety and comfort are our priority. Find emergency contacts and get in touch with us.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Emergency Contacts */}
          <div className="lg:col-span-2">
            <Card className="mb-8 border-red-200 bg-red-50/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-red-800">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Emergency Contacts / आपातकालीन संपर्क</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {emergencyContacts.map((category) => (
                    <div key={category.category} className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className={`p-2 rounded-full ${category.color} text-white`}>
                          <category.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{category.category}</h4>
                          <p className="text-sm text-muted-foreground">{category.categoryHi}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {category.contacts.map((contact, index) => (
                          <div key={index} className="bg-white rounded-lg p-3 border border-border/50">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-sm text-foreground">{contact.label}</p>
                                <div className="flex items-center space-x-2">
                                  <Phone className="h-3 w-3 text-accent" />
                                  <span className="text-sm font-mono text-foreground">{contact.number}</span>
                                </div>
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                <Clock className="h-3 w-3 mr-1" />
                                {contact.available}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* General Information */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-foreground">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span>General Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Main Office</h4>
                    <p className="text-sm text-muted-foreground">
                      Tourism Board Office<br />
                      Station Road, Jagdalpur<br />
                      Bastar, Chhattisgarh - 494001
                    </p>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-accent" />
                      <span className="text-sm">info@chalgubebastar.com</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Office Hours</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                      <p>Sunday: 10:00 AM - 4:00 PM</p>
                      <p>Emergency: 24/7 Available</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-accent" />
                      <span className="text-sm">+91-7782-223344</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-foreground">
                  <Send className="h-5 w-5 text-accent" />
                  <span>Send us a Message</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name / आपका नाम"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Your Email / आपका ईमेल"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      name="subject"
                      placeholder="Subject / विषय"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your Message / आपका संदेश"
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <Button type="submit" variant="cultural" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="mt-6 border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start h-auto p-3">
                  <div className="text-left">
                    <p className="font-medium">Download Travel Guide</p>
                    <p className="text-sm text-muted-foreground">Complete Bastar travel information</p>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start h-auto p-3">
                  <div className="text-left">
                    <p className="font-medium">Weather Updates</p>
                    <p className="text-sm text-muted-foreground">Current weather conditions</p>
                  </div>
                </Button>
                <Button variant="ghost" className="w-full justify-start h-auto p-3">
                  <div className="text-left">
                    <p className="font-medium">Local Guidelines</p>
                    <p className="text-sm text-muted-foreground">Travel tips and cultural etiquette</p>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;