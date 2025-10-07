import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Camera, Play, Palette, MapPin, Calendar, Star } from "lucide-react";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const photos = [
    {
      id: 1,
      src: "https://static2.tripoto.com/media/filter/tst/img/375186/TripDocument/1504495447_1406181496_waterfalls_to_visit_in_the_monsoon_part_i_cox_kings_blog.jpg",
      title: "Chitrakote Waterfall",
      titleHi: "चित्रकोट जलप्रपात",
      location: "Bastar",
      rating: 4.8,
      description: "The Niagara of India in all its glory"
    },
    {
      id: 2,
      src: "https://i.pinimg.com/736x/74/7e/7c/747e7cf1555d7e1a2e47c1452db38679.jpg",
      title: "Danteshwari Temple",
      titleHi: "दंतेश्वरी मंदिर",
      location: "Dantewada",
      rating: 4.9,
      description: "Ancient shrine of the goddess Danteshwari"
    },
    {
      id: 3,
      src: "https://www.earthtrip.in/gallery/cityImage/1465881080_kangar.JPG",
      title: "Kanger Valley",
      titleHi: "कांगेर घाटी",
      location: "Jagdalpur",
      rating: 4.7,
      description: "Pristine national park with diverse wildlife"
    },
    {
      id: 4,
      src: "https://cdn.s3waas.gov.in/s3556f391937dfd4398cbac35e050a2177/uploads/bfi_thumb/2018061039-olw8nxbgm7m7o1i4b8zae6ujvb04trhhsoaz2qrrm2.jpg",
      title: "Barsur Temples",
      titleHi: "बारसूर मंदिर",
      location: "Barsur",
      rating: 4.6,
      description: "Land of 147 ancient temples"
    },
    {
      id: 5,
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9bgenSgbI_s5P5TX4jFTndaSdATiB29Anhw&s",
      title: "Tribal Village",
      titleHi: "आदिवासी गांव",
      location: "Dantewada",
      rating: 4.8,
      description: "Traditional Gond village life"
    },
    {
      id: 6,
      src: "https://www.hlimg.com/images/things2do/738X538/1_1530349868t.jpg",
      title: "Sunset at Tirathgarh",
      titleHi: "तीरथगढ़ सूर्यास्त",
      location: "Kanger Valley",
      rating: 4.9,
      description: "Magical evening at Tirathgarh Falls"
    }
  ];

  const videos = [
    {
      id: 1,
      thumbnail: "@/assets/baster-dance.mp4",
      title: "Bastar Dussehra Celebration",
      titleHi: "बस्तर दशहरा उत्सव",
      duration: "3:45",
      views: "125K",
      description: "75-day long unique Dussehra festival"
    },
    {
      id: 2,
      thumbnail: "/api/placeholder/400/300",
      title: "Tribal Dance Performance",
      titleHi: "आदिवासी नृत्य प्रदर्शन",
      duration: "2:30",
      views: "89K",
      description: "Traditional Gond and Maria tribe dances"
    },
    {
      id: 3,
      thumbnail: "/api/placeholder/400/300",
      title: "Craft Making Workshop",
      titleHi: "शिल्प निर्माण कार्यशाला",
      duration: "5:12",
      views: "67K",
      description: "Bell metal and bamboo craft making"
    },
    {
      id: 4,
      thumbnail: "/api/placeholder/400/300",
      title: "Food Trail in Bastar",
      titleHi: "बस्तर में खाद्य यात्रा",
      duration: "4:20",
      views: "95K",
      description: "Local delicacies and traditional cuisine"
    }
  ];

  const handicrafts = [
    {
      id: 1,
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm2Uk8u9Sdr2JJ7TpdYiBupQwB5xsq5CpXmw&s",
      name: "Bell Metal Artifacts",
      nameHi: "घंटा धातु कलाकृतियां",
      material: "Bell Metal",
      origin: "Kondagaon",
      price: "₹500 - ₹5000",
      artisan: "Tribal artisans",
      description: "Traditional Dhokra art technique"
    },
    {
      id: 2,
      src: "https://cf-img-a-in.tosshub.com/sites/visualstory/wp/2023/11/bamboo-tokari.jpg?size=*:900",
      name: "Bamboo Baskets",
      nameHi: "बांस की टोकरियां",
      material: "Bamboo",
      origin: "Narayanpur",
      price: "₹200 - ₹1500",
      artisan: "Local weavers",
      description: "Intricate bamboo weaving patterns"
    },
    {
      id: 3,
      src: "https://tiimg.tistatic.com/fp/1/007/778/decoration-beautiful-tradition-wood-lord-ganesh-statue-for-home-office-967.jpg",
      name: "Wooden Sculptures",
      nameHi: "लकड़ी की मूर्तियां",
      material: "Teak Wood",
      origin: "Jagdalpur",
      price: "₹800 - ₹8000",
      artisan: "Wood carvers",
      description: "Hand-carved tribal motifs"
    },
    {
      id: 4,
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIKW9FxXp49iGxRzrgv8-CV2qE-THZoeL-uA&s",
      name: "Iron Craft",
      nameHi: "लोहे का शिल्प",
      material: "Wrought Iron",
      origin: "Bastar",
      price: "₹300 - ₹3000",
      artisan: "Blacksmiths",
      description: "Traditional iron work tools and decor"
    },
    {
      id: 5,
      src: "https://static.wixstatic.com/media/901fe1_e6829bc746e24fe5bf19ae18599b588f~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/901fe1_e6829bc746e24fe5bf19ae18599b588f~mv2.jpg",
      name: "Textile Art",
      nameHi: "वस्त्र कला",
      material: "Cotton & Silk",
      origin: "Dantewada",
      price: "₹600 - ₹4000",
      artisan: "Women weavers",
      description: "Traditional tribal patterns and colors"
    },
    {
      id: 6,
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW8DkefjkURG-ZOihy9blkS1cgncOKqPehlg&s",
      name: "Terracotta Pottery",
      nameHi: "टेराकोटा मिट्टी के बर्तन",
      material: "Clay",
      origin: "Kondagaon",
      price: "₹150 - ₹2000",
      artisan: "Potter families",
      description: "Traditional clay work with tribal designs"
    }
  ];

  return (
    <section id="gallery" className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Bastar Gallery
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-accent mb-4">
            बस्तर गैलरी
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover the visual stories of Bastar through our curated collection of photos, videos, and traditional handicrafts
          </p>
        </div>

        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="photos" className="flex items-center space-x-2">
              <Camera className="h-4 w-4" />
              <span>Photos</span>
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex items-center space-x-2">
              <Play className="h-4 w-4" />
              <span>Videos</span>
            </TabsTrigger>
            <TabsTrigger value="handicrafts" className="flex items-center space-x-2">
              <Palette className="h-4 w-4" />
              <span>Handicrafts</span>
            </TabsTrigger>
          </TabsList>

          {/* Photos Tab */}
          <TabsContent value="photos">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <Dialog key={photo.id}>
                  <DialogTrigger asChild>
                    <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                      <div className="relative overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-black/70 text-white flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{photo.rating}</span>
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-foreground mb-1">{photo.title}</h3>
                        <h4 className="text-sm font-medium text-accent mb-2">{photo.titleHi}</h4>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                          <MapPin className="h-3 w-3" />
                          <span>{photo.location}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{photo.description}</p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-auto rounded-lg"
                    />
                    <div className="p-4">
                      <h3 className="text-2xl font-bold text-foreground mb-2">{photo.title}</h3>
                      <p className="text-muted-foreground">{photo.description}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videos.map((video) => (
                <Card key={video.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="lg" className="rounded-full">
                        <Play className="h-6 w-6 fill-white" />
                      </Button>
                    </div>
                    <div className="absolute bottom-2 right-2">
                      <Badge className="bg-black/70 text-white">{video.duration}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground mb-1">{video.title}</h3>
                    <h4 className="text-sm font-medium text-accent mb-2">{video.titleHi}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{video.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{video.views} views</span>
                      <Button variant="outline" size="sm">Watch Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Handicrafts Tab */}
          <TabsContent value="handicrafts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {handicrafts.map((craft) => (
                <Card key={craft.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img
                      src={craft.src}
                      alt={craft.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground mb-1">{craft.name}</h3>
                    <h4 className="text-sm font-medium text-accent mb-2">{craft.nameHi}</h4>
                    
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Material:</span>
                        <Badge variant="secondary">{craft.material}</Badge>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{craft.origin}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Artisan:</span>
                        <span className="text-foreground">{craft.artisan}</span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground mb-3">{craft.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-accent">{craft.price}</span>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Gallery CTA */}
        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Share Your Bastar Moments
              </h3>
              <p className="text-muted-foreground mb-6">
                Upload your photos and videos to inspire other travelers
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="cultural" className="min-w-[200px]">
                  Upload Photos
                </Button>
                <Button variant="outline" className="min-w-[200px]">
                  Submit Video
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;