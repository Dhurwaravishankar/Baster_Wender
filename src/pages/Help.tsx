import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone, Hospital, Shield, HelpCircle, Mail, MapPin } from "lucide-react";

const Help = () => {
  const emergencyContacts = [
    {
      title: "Tourist Police",
      number: "1363",
      description: "24/7 tourist assistance and safety",
      icon: Shield
    },
    {
      title: "Emergency Services",
      number: "112",
      description: "All emergency services - Police, Fire, Medical",
      icon: Phone
    },
    {
      title: "District Hospital",
      number: "07782-222108",
      description: "Medical emergency and healthcare services",
      icon: Hospital
    },
    {
      title: "Tourist Helpline",
      number: "1363",
      description: "Travel information and guidance",
      icon: HelpCircle
    }
  ];

  const faqs = [
    {
      question: "What is the best time to visit Bastar?",
      answer: "The best time to visit Bastar is between October to March when the weather is pleasant and ideal for sightseeing. Monsoon season (July-September) offers lush greenery but may affect travel plans."
    },
    {
      question: "Are permits required to visit tribal areas?",
      answer: "For most tourist destinations in Bastar, no special permits are required. However, for some interior tribal villages, you may need permission from local authorities. It's recommended to check with tourist information centers."
    },
    {
      question: "What languages are spoken in Bastar?",
      answer: "Hindi and Chhattisgarhi are widely spoken. Local tribal languages include Gondi and Halbi. English is understood in tourist areas and hotels."
    },
    {
      question: "Is it safe to travel alone in Bastar?",
      answer: "Bastar is generally safe for tourists. However, it's recommended to travel in groups, especially to remote areas. Always inform your hotel about your travel plans and expected return time."
    },
    {
      question: "What should I pack for a Bastar trip?",
      answer: "Pack comfortable walking shoes, light cotton clothes, insect repellent, sunscreen, camera, power bank, and any personal medications. If visiting during monsoon, pack rain gear."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header */}
      <section className="relative bg-gradient-to-r from-primary/20 to-accent/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Tourist Safety & Assistance
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're here to help ensure your safe and memorable journey through Bastar
            </p>
          </div>
        </div>
      </section>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Emergency Contacts */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">Emergency Contacts</h2>
              <div className="grid gap-6">
                {emergencyContacts.map((contact, index) => {
                  const IconComponent = contact.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-primary/10 rounded-full">
                            <IconComponent className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{contact.title}</CardTitle>
                            <CardDescription>{contact.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Button className="w-full" variant="outline">
                          <Phone className="h-4 w-4 mr-2" />
                          Call {contact.number}
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Contact Form */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Contact Us</CardTitle>
                  <CardDescription>
                    Have questions? Send us a message and we'll get back to you soon.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Your name" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="your@email.com" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="How can we help you?" 
                      rows={4}
                    />
                  </div>
                  <Button className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4">
                    <AccordionTrigger className="text-left hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              {/* Safety Tips */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Safety Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      Always carry identification documents and emergency contact numbers
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      Inform your hotel about your daily travel plans and expected return time
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      Respect local customs and tribal traditions during your visit
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      Stay hydrated and carry basic first aid supplies
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      Use authorized guides and transport services for remote area visits
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;