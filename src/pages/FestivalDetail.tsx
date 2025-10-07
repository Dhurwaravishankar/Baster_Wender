import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  Users,
  Camera,
  Upload,
  Play,
  Heart,
  Share2
} from "lucide-react";

const FestivalDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userRating, setUserRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [userComment, setUserComment] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Festival data - in a real app, this would come from an API
  const festivalData: any = {
    "bastar-dussehra": {
      id: 1,
      name: "Bastar Dussehra",
      nameHi: "बस्तर दशहरा",
      heroImage: "https://utsav.gov.in/public/uploads/event_picture_image/event_159/1652203225499557453.jpg",
      heroVideo: "/api/placeholder/video",
      duration: "75 Days",
      dates: "July 15 - October 2",
      location: "Jagdalpur, Bastar",
      category: "Major Festival",
      rating: 4.8,
      totalReviews: 324,
      description: "The Bastar Dussehra is a unique 75-day festival celebrated by the tribal communities of Chhattisgarh. Unlike the traditional 10-day Dussehra celebrated across India, this festival showcases the rich tribal culture and traditions that have been preserved for centuries.",
      descriptionHi: "बस्तर दशहरा छत्तीसगढ़ के आदिवासी समुदायों द्वारा मनाया जाने वाला एक अनूठा 75-दिवसीय त्योहार है। भारत भर में मनाए जाने वाले पारंपरिक 10-दिवसीय दशहरे के विपरीत, यह त्योहार समृद्ध आदिवासी संस्कृति और परंपराओं को प्रदर्शित करता है।",
      history: "The festival has its roots in the 14th century when the Kakatiya dynasty ruled the region. It begins with the ritual of 'Kachan Gudi' and culminates with 'Ohadi'. The festival is dedicated to Devi Danteshwari, the goddess of the region, and involves elaborate rituals performed by tribal priests.",
      historyHi: "इस त्योहार की जड़ें 14वीं शताब्दी में हैं जब काकतीय राजवंश इस क्षेत्र पर शासन करता था। यह 'कच्छान गुड़ी' के अनुष्ठान से शुरू होता है और 'ओहाड़ी' के साथ समाप्त होता है।",
      highlights: [
        "Longest Dussehra celebration in the world",
        "Unique tribal rituals and customs",
        "Royal processions with traditional chariots",
        "Cultural performances by local artists",
        "Traditional tribal music and dance",
        "Ancient goddess worship ceremonies"
      ],
      timeline: [
        { day: "Day 1", event: "Kachan Gudi - Festival inauguration" },
        { day: "Day 8", event: "Jogi Bithai - Seating of the priest" },
        { day: "Day 42", event: "Kalash Sthapana - Pot installation" },
        { day: "Day 70", event: "Rath Yatra - Chariot procession" },
        { day: "Day 75", event: "Ohadi - Festival conclusion" }
      ],
      bestTimeToVisit: "October (final days) for grand celebrations",
      howToReach: {
        byAir: "Raipur Airport (300 km) - Regular flights from major cities",
        byTrain: "Jagdalpur Railway Station - Connected to major cities",
        byRoad: "Well-connected by NH-30, regular bus services available"
      },
      nearbyStays: [
        {
          name: "Bastar Palace Resort",
          type: "Heritage Hotel",
          distance: "2 km from main venue",
          rating: 4.2
        },
        {
          name: "Tribal Homestay Experience",
          type: "Homestay",
          distance: "1 km from venue",
          rating: 4.5
        }
      ],
      tips: [
        "Book accommodation well in advance during festival days",
        "Carry comfortable walking shoes for processions",
        "Respect local customs and photography restrictions",
        "Try local tribal cuisine and handicrafts",
        "Stay hydrated and carry basic first aid"
      ],
      entryFee: "Free for most events, ₹100 for special cultural programs",
      gallery: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6XbGFfmaU42AXAHbZIurR8GclORxSQdvzoLN2ssL_DlZKblCuuLT6UklmFAwkL1fkMwo&usqp=CAU",
        "https://i0.wp.com/www.socialnews.xyz/wp-content/uploads/2025/09/25/1000782273-scaled.jpg?fit=2560%2C1920&quality=80&zoom=1&ssl=1?v=1758819662",
        "https://bastariya.com/wp-content/uploads/2017/11/The-World-Famous-Bastar-Dussehra.jpg",
        "https://chinkarajourneys.wordpress.com/wp-content/uploads/2017/09/dsc_2376.jpg?w=543&h=361",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnb-gETo9vqS9wbXFs_qyohx4E7SKtQCiDoVcASLWEXoVAyQN_7rOR7X5ld3uY3C5_LTc&usqp=CAU",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmpxYlfW1_Oxok8RFhm1TK683elSTYqW1UXnFu73f4NprdW3txlOQLHIKWaSEyKb_i9yo&usqp=CAU"
      ],
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3794.123!2d82.0334!3d19.0826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzU3LjQiTiA4MsKwMDInMDAuMiJF!5e0!3m2!1sen!2sin!4v1"
    },
    "madai-festival": {
      id: 2,
      name: "Madai Festival",
      nameHi: "मड़ई उत्सव",
      heroImage: "https://magikindia.com/wp-content/uploads/2026/10/fagun-malai-bastar-1024x683.jpg",
      duration: "3 Days",
      dates: "February 20 - 22",
      location: "Various Villages",
      category: "Cultural Fair",
      rating: 4.5,
      totalReviews: 156,
      description: "Madai is a traditional tribal fair that celebrates harvest, community bonding, and cultural exchange among different tribal groups of Bastar.",
      descriptionHi: "मड़ई एक पारंपरिक आदिवासी मेला है जो फसल, सामुदायिक बंधन और बस्तर के विभिन्न आदिवासी समूहों के बीच सांस्कृतिक आदान-प्रदान का जश्न मनाता है।",
      history: "Madai festivals have been celebrated for over 500 years as a way for tribal communities to come together, trade goods, arrange marriages, and celebrate their shared heritage.",
      highlights: [
        "Traditional tribal handicrafts market",
        "Folk music and dance performances",
        "Local cuisine and delicacies",
        "Community bonding activities",
        "Cultural exchange programs"
      ],
      bestTimeToVisit: "February-March when weather is pleasant",
      entryFee: "Free entry",
      gallery: [
        "https://3.imimg.com/data3/PT/IF/MY-9054712/madai-festival-tour-500x500.png",
        "https://bastariya.com/wp-content/uploads/2017/12/DSC_5098_0.jpg",
        "https://magikindia.com/wp-content/uploads/2026/10/fagun-madai-1024x683.jpg",
        "https://static.livebooks.com/dbade8fa1a584f62a804aa32ef9b3d86/i/ce3e4118537e4be7a2c61b473de42fd7/1/4SoifmQp7LJ6yDtMuFY2x/untitled-4.jpg"
      ],
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3794.123!2d82.0334!3d19.0826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzU3LjQiTiA4MsKwMDInMDAuMiJF!5e0!3m2!1sen!2sin!4v1"
    }
    // Add more festivals as needed
  };

  const festival = festivalData[slug || ""];

  const [comments, setComments] = useState([
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      comment: "Amazing experience! The tribal culture is so rich and vibrant. Definitely coming back next year.",
      date: "2 days ago",
      helpful: 12
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      rating: 4,
      comment: "Beautiful festival with unique traditions. The food and hospitality were excellent.",
      date: "1 week ago",
      helpful: 8
    }
  ]);

  useEffect(() => {
    if (!festival) {
      navigate('/festivals');
    }
  }, [festival, navigate]);

  const handleRatingSubmit = () => {
    if (userRating > 0 && userComment.trim()) {
      const newComment = {
        id: comments.length + 1,
        name: "Anonymous User",
        rating: userRating,
        comment: userComment,
        date: "Just now",
        helpful: 0
      };
      setComments([newComment, ...comments]);
      setUserRating(0);
      setUserComment("");
      toast({
        title: "Thank you for your review!",
        description: "Your feedback helps other travelers plan their visit.",
      });
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      toast({
        title: "Photo uploaded!",
        description: "Thank you for sharing your festival experience.",
      });
    }
  };

  if (!festival) {
    return <div>Festival not found</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <img 
          src={festival.heroImage} 
          alt={festival.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 left-4 text-white hover:bg-white/20 z-10"
          onClick={() => navigate('/festivals')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Festivals
        </Button>

        {/* Bookmark Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 text-white hover:bg-white/20 z-10"
          onClick={() => setIsBookmarked(!isBookmarked)}
        >
          <Heart className={`h-4 w-4 mr-2 ${isBookmarked ? 'fill-red-500 text-red-500' : ''}`} />
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </Button>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-accent text-accent-foreground">
              {festival.category}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">
              {festival.name}
            </h1>
            <h2 className="text-2xl md:text-3xl text-white/90 mb-4">
              {festival.nameHi}
            </h2>
            
            {/* Rating and Reviews */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-6 w-6 ${
                      star <= Math.floor(festival.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-white/50'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xl font-semibold text-white">{festival.rating}</span>
              <span className="text-white/80">({festival.totalReviews} reviews)</span>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 text-white/90">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>{festival.dates}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>{festival.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>{festival.duration}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Play Video Button (if video exists) */}
        {festival.heroVideo && (
          <Button
            variant="ghost"
            size="lg"
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white hover:bg-white/20"
          >
            <Play className="h-8 w-8" />
          </Button>
        )}
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Description Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">About the Festival</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {festival.description}
                </p>
                <p className="text-muted-foreground/80 italic">
                  {festival.descriptionHi}
                </p>
                
                {festival.history && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-foreground mb-2">Historical Background</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {festival.history}
                    </p>
                    {festival.historyHi && (
                      <p className="text-muted-foreground/80 italic mt-2">
                        {festival.historyHi}
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Highlights */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Festival Highlights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {festival.highlights.map((highlight: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                      <span className="text-sm font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Timeline (if available) */}
            {festival.timeline && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Festival Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {festival.timeline.map((item: any, index: number) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
                        <Badge variant="outline" className="bg-accent text-accent-foreground">
                          {item.day}
                        </Badge>
                        <div>
                          <p className="font-medium text-foreground">{item.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Gallery */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center justify-between">
                  Photo Gallery
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="relative">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Your Photo
                      <Input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={handleImageUpload}
                      />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {festival.gallery.map((image: string, index: number) => (
                    <div
                      key={index}
                      className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
                      onClick={() => {
                        setLightboxImage(image);
                        setLightboxOpen(true);
                      }}
                    >
                      <img
                        src={image}
                        alt={`Festival image ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <Camera className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Visitor Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Add Review Form */}
                <div className="border-b pb-6">
                  <h4 className="font-semibold mb-4">Share your experience</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Your Rating</label>
                      <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-6 w-6 cursor-pointer transition-colors ${
                              star <= (hoveredStar || userRating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground hover:text-yellow-400'
                            }`}
                            onClick={() => setUserRating(star)}
                            onMouseEnter={() => setHoveredStar(star)}
                            onMouseLeave={() => setHoveredStar(0)}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">Your Review</label>
                      <Textarea
                        placeholder="Share your experience about this festival..."
                        value={userComment}
                        onChange={(e) => setUserComment(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>
                    
                    <Button 
                      onClick={handleRatingSubmit}
                      disabled={userRating === 0 || !userComment.trim()}
                      className="bg-cultural-green hover:bg-cultural-brown"
                    >
                      Submit Review
                    </Button>
                  </div>
                </div>

                {/* Existing Reviews */}
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h5 className="font-semibold">{comment.name}</h5>
                          <div className="flex items-center space-x-1 mt-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= comment.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-muted-foreground'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">{comment.date}</span>
                      </div>
                      <p className="text-muted-foreground mb-2">{comment.comment}</p>
                      <Button variant="ghost" size="sm" className="text-xs">
                        Helpful ({comment.helpful})
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle>Festival Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-medium">Best Time to Visit</p>
                    <p className="text-sm text-muted-foreground">{festival.bestTimeToVisit}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-medium">Entry Fee</p>
                    <p className="text-sm text-muted-foreground">{festival.entryFee}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* How to Reach */}
            {festival.howToReach && (
              <Card>
                <CardHeader>
                  <CardTitle>How to Reach</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-medium">By Air</p>
                    <p className="text-sm text-muted-foreground">{festival.howToReach.byAir}</p>
                  </div>
                  <div>
                    <p className="font-medium">By Train</p>
                    <p className="text-sm text-muted-foreground">{festival.howToReach.byTrain}</p>
                  </div>
                  <div>
                    <p className="font-medium">By Road</p>
                    <p className="text-sm text-muted-foreground">{festival.howToReach.byRoad}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Nearby Stays */}
            {festival.nearbyStays && (
              <Card>
                <CardHeader>
                  <CardTitle>Nearby Stays</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {festival.nearbyStays.map((stay: any, index: number) => (
                    <div key={index} className="p-3 bg-muted/30 rounded-lg">
                      <h4 className="font-medium">{stay.name}</h4>
                      <p className="text-sm text-muted-foreground">{stay.type}</p>
                      <p className="text-xs text-muted-foreground">{stay.distance}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">{stay.rating}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Tips */}
            {festival.tips && (
              <Card>
                <CardHeader>
                  <CardTitle>Travel Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {festival.tips.map((tip: string, index: number) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Share */}
            <Card>
              <CardHeader>
                <CardTitle>Share this Festival</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share with Friends
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Location Map</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full h-96 rounded-lg overflow-hidden">
                <iframe
                  src={festival.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${festival.name} Location`}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={lightboxImage}
              alt="Festival gallery"
              className="max-w-full max-h-full object-contain"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              onClick={() => setLightboxOpen(false)}
            >
              ✕
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FestivalDetail;
