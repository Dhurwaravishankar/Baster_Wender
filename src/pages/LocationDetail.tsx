import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Clock, 
  Hotel, 
  Lightbulb, 
  Camera,
  Bookmark,
  Plus,
  X,
  Send
} from "lucide-react";
import chitrakoteHero from "@/assets/chitrakote-hero.jpg";
import danteshwariTemple from "@/assets/danteshwari-temple.jpg";
import kangerValley from "@/assets/kanger-valley.jpg";
import barsurTemples from "@/assets/barsur-temples.jpg";
import haatBazaar from "@/assets/haat-bazaar.jpg";

// Mock data for locations
const locationData = {
  1: {
    name: "Chitrakote Waterfall",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/chitrakote-water-falls-jagdalpur-chhattisgarh-3-attr-about?qlt=82&ts=1727011312705",
    rating: 4.8,
    totalReviews: 340,
    description: [
      "Known as the 'Niagara of India', Chitrakote Waterfall is the broadest waterfall in India, cascading down from a height of 30 meters. The horseshoe-shaped waterfall creates a spectacular display, especially during monsoon season when the water flow is at its peak.",
      "The waterfall is formed by the Indrawati River and offers breathtaking views from multiple vantage points. The roaring sound of water combined with the misty spray creates an ethereal atmosphere that captivates every visitor.",
      "Local legends speak of this place as blessed by the gods, where the river goddess Indrawati chose to dance eternally. The surrounding dense forests add to the mystical charm of this natural wonder."
    ],
    howToReach: "By Road: 40 km from Jagdalpur via NH326. Auto/Taxi available. By Train: Jagdalpur Railway Station (40 km). By Bus: Regular buses from Jagdalpur.",
    bestTime: "Monsoon (July-September) for full flow, Post-monsoon (October-February) for pleasant weather",
    nearbyStays: "Bastar Jungle Resort (5 km), Chitrakote Guest House (2 km)",
    tips: "Carry rain gear during monsoon, Wear non-slip shoes, Local guides available at entry, Entry fee: ₹20 per person",
    gallery: ["https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhySrTcSlcaih-aqAWfOuaFl9uLULrhiprjagh02Xnom5WirVmS6brD7JmWQu8KrfsYV5ecEaDXrGNPP7DbSYYBab-ghTaFuI-EPX-pSWvzkedEN8ba4REHv8nlu_sYP5wGfKJZFGpaVnM/w1200-h630-p-k-no-nu/chitrakoot+waterfall+bastar.jpg"
,
       "https://static2.tripoto.com/media/filter/tst/img/375186/TripDocument/1504495447_1406181496_waterfalls_to_visit_in_the_monsoon_part_i_cox_kings_blog.jpg",
       "https://unexploredbastar.com/wp-content/uploads/2025/04/chitrakote-boating-1024x1024.jpg"
        , "https://www.ntraveladvisor.com/wp-content/uploads/2022/07/Chitrakote-Falls.jpg"
        , "https://thumbs.dreamstime.com/b/chitrakoot-waterfalls-25220709.jpg"
        , "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiyZRJbGC2tf0E5H4hxc8USoIyL_mPHvI7GsIJUgawFxchmaUNQ3_2Fg8PlxVpnnw1rMeQHV9QEsNKCSz2soOWud3EfxRE4L37MsizatNeUJ4fMurKEIWjEWGCOdLexfmixGt7OXZAd7cs/s1600/chitrakoot+falls+chhattisgarh.jpg"
      ],
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.5!2d81.7064!3d19.1875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzE1LjAiTiA4McKwNDInMjMuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
  },
  2: {
    name: "Danteshwari Temple",
    image: "https://chhattisgarhpedia.com/upload/blog/danteshwari-temple-chhattisgarh-one-of-52-shakti-peethas.webp",
    rating: 4.7,
    totalReviews: 280,
    description: [
      "Danteshwari Temple is one of the 52 Shakti Peethas, dedicated to Goddess Danteshwari, the presiding deity of Bastar. According to Hindu mythology, this is where the tooth (dant) of Goddess Sati fell during Lord Shiva's cosmic dance of destruction.",
      "Built in the 14th century, the temple showcases exquisite Kalinga architecture with intricate stone carvings. The temple complex houses several smaller shrines and is a center of spiritual activity throughout the year.",
      "The temple holds immense significance for the tribal communities of Bastar, who consider Danteshwari as their protective mother goddess. The annual Dussehra festival here is celebrated with unique tribal traditions."
    ],
    howToReach: "By Road: Located in Dantewada, 80 km from Jagdalpur. By Train: Dantewada Railway Station (5 km). By Bus: Regular buses from Jagdalpur and Raipur.",
    bestTime: "October to March for pleasant weather, Dussehra (September/October) for festival experience",
    nearbyStays: "Dantewada Guest House (3 km), Bastar Palace Hotel (2 km)",
    tips: "Dress modestly, Photography allowed in outer areas only, Free entry, Local prasad available",
    gallery: [
       "https://chhattisgarhpedia.com/upload/blog/danteshwari-temple-chhattisgarh-one-of-52-shakti-peethas.webp",
       "https://www.gosahin.com/go/p/b/t/1519453674_Danteshwari-Temple4.jpg", 
       "https://thumbs.dreamstime.com/b/danteshwari-temple-dantewada-chhattishgarh-322965162.jpg", 
       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv_uBhKm3WYGrBE9Qnr2fOCKpI9lTDalz41JIBHJ_ay0TWA2_fiEFYBMh4Cc-JUmcqWjM&usqp=CAU",
        "https://www.hlimg.com/images/things2do/738X538/danteshwari-temple-1509794863t.jpg", 
        "https://maadanteshwari.in/assets/img/slider/slider-0008.jpg"
      ],
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.5!2d81.3553!3d18.8953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDUzJzQzLjEiTiA4McKwMjEnMTkuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
  },

  
  3: {
    name: "Kanger Valley National Park",
    image: "https://www.trawell.in/admin/images/upload/087391340Jagdalpur_Kanger_Valley_National_Park_Main.jpg",
    rating: 4.6,
    totalReviews: 220,
    description: [
      "A dense tropical forest reserve known for stalactite caves and wildlife.",
      "Home to Tirathgarh Waterfall and rare species like the Bastar Hill Myna.",
      "Perfect for trekking, cave exploration, and nature photography."
    ],
    howToReach: "27 km from Jagdalpur on NH43.",
    bestTime: "October to February",
    nearbyStays: "Forest Rest House, Eco Cottages",
    tips: "Carry a flashlight for caves, Entry fee applies.",
    gallery: [
      "https://www.clubmahindra.com/blog/media/section_images/chhattisga-fa45fa3144fcf3b.jpg",
      "https://www.earthtrip.in/gallery/cityImage/1465881080_kangar.JPG",
      "https://static.toiimg.com/thumb/msid-118943591,width-1280,height-720,resizemode-72/118943591.jpg",
      "https://kangervalley.cg.nic.in/images/photos/1.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh_EongdtnALy2w8L9-JJHwkdmpyEeTYUuniCGnDJCZ35khwRV9fyIqDy6znro9ov4_P1ejIfFjGDiCq-Osv1XkAO6oOEWnpsG7VygSDG_ly7g25LWZMUxQMAmFrozctOuihsaHYHykWZYY/s640/tuhyre.jpg"
    ],
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d10000!2d81.88963531815762!3d18.918847300109647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1234567890"

},


  4: {
    name: "Barsur Temples",
    image: "https://www.chhattisgarhtourism.in/images/places-to-visit/barsur.jpg",
    rating: 4.5,
    totalReviews: 190,
    description: [
      "Known as the 'City of Temples', Barsur was once the capital of ancient Bastar.",
      "Famous for twin Ganesha idols and unique stone temples from the 10th century.",
      "A serene place blending history, art, and spirituality."
    ],
    howToReach: "75 km from Jagdalpur, 20 km from Dantewada.",
    bestTime: "October to February",
    nearbyStays: "Hotels in Dantewada, Local lodges",
    tips: "Visit early morning for best photos, Carry water.",
    gallery: [
      "https://unexploredbastar.com/wp-content/uploads/2021/07/barsoor.jpg",
      "https://cdn.s3waas.gov.in/s3556f391937dfd4398cbac35e050a2177/uploads/bfi_thumb/2018061039-olw8nxbgm7m7o1i4b8zae6ujvb04trhhsoaz2qrrm2.jpg",
      "https://www.shutterstock.com/image-photo/barsur-barsoor22-december2012-eexterior-view-600w-1357192574.jpg",
      "https://www.shutterstock.com/image-photo/barsur-22december-2011-battisha-hindu-600nw-1357263317.jpg",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiSCA5WqhbAM0-JXsdaBHH2RB_Mxg5x9vknAl72hzzSe0BbV923MEjjKleP3j_m48mQgJxI5vwzKnXOu_cfcwHQP4PhkoYuKh-7Gf2y32jl2nh5vtTk7p2nc_kVIDDw9eXkOo6CcDZlfa2n/s1600/barsur-0.jpg"


    ],
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d10000!2d81.38641836084324!3d19.141964531456868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1234567890"

  },

  5: {
  name: "Haat Bazaar",
  image: "https://c8.alamy.com/comp/2DAR39E/pottery-in-udaipur-market-india-2DAR39E.jpg",
  rating: 4.6,
  totalReviews: 200,
  description: [
    "The Haat Bazaar in Jagdalpur is a vibrant weekly tribal market where locals from nearby villages gather to trade traditional crafts, organic produce, and handmade goods.",
    "It’s an authentic window into Bastar’s cultural life — filled with colorful attire, folk music, and local delicacies.",
    "Visitors can find handwoven bamboo crafts, bell metal art, and Bastar’s famous mahua-based products."
  ],
  howToReach: "Located on NH 30, Jagdalpur. 5 km from main city center. Auto/Taxi available from any part of town.",
  bestTime: "Morning hours (8 AM – 12 PM) on market days (usually Sunday/Tuesday).",
  nearbyStays: "Hotel Naman Bastar (2 km), Bastar Jungle Resort (8 km)",
  tips: "Carry cash, as digital payments are limited. Ask before taking photos. Try local snacks made from mahua and rice.",
  gallery: [
    "https://c8.alamy.com/comp/KAG3NG/hand-made-beautiful-artifacts-for-sale-at-a-shop-in-delhi-haat-new-KAG3NG.jpg",
    "https://c8.alamy.com/comp/2BGD613/street-market-exhibition-of-handmade-pots-ceramic-products-souvenirs-udaipur-rajasthan-india-2BGD613.jpg",
    "https://c8.alamy.com/comp/2JJGHDY/the-bengali-women-were-making-hand-painting-on-the-selling-handicraft-products-on-display-during-the-hand-craft-fair-in-kolkata-india-2JJGHDY.jpg",
    "https://www.tatacapital.com/blog/wp-content/uploads/2024/05/may-19.jpg",
    "https://c8.alamy.com/comp/2DAR39E/pottery-in-udaipur-market-india-2DAR39E.jpg",

  ],
 mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60303.023038148385!2d81.95821797910159!3d19.154149900000018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a301101bc381ac3%3A0x76a8a35fdf8cdb43!2sBastar%20Haat!5e0!3m2!1sen!2sin!4v1759803036852!5m2!1sen!2sin"
}



  // Add more locations as needed
};

const LocationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userRating, setUserRating] = useState(0);
  const [userReview, setUserReview] = useState("");
  const [hoveredStar, setHoveredStar] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [locationRating, setLocationRating] = useState<{rating: number, totalReviews: number}>({
    rating: 0,
    totalReviews: 0
  });
  const [hasUserRated, setHasUserRated] = useState(false);
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      rating: 5,
      review: "Absolutely breathtaking! The waterfall during monsoon is a sight to behold. Must visit place in Bastar.",
      date: "2 days ago"
    },
    {
      id: 2,
      name: "Priya Sharma",
      rating: 4,
      review: "Beautiful location with great photography opportunities. The local guides are very helpful.",
      date: "1 week ago"
    }
  ]);

  const location = locationData[parseInt(id || "1") as keyof typeof locationData] || locationData[1];

  // Load rating data from localStorage on component mount
  useEffect(() => {
    const savedRatings = localStorage.getItem(`location_${id}_ratings`);
    const userRatedFlag = localStorage.getItem(`location_${id}_user_rated`);
    
    if (savedRatings) {
      const { rating, totalReviews } = JSON.parse(savedRatings);
      setLocationRating({ rating, totalReviews });
    } else {
      // Initialize with default data
      setLocationRating({
        rating: location.rating,
        totalReviews: location.totalReviews
      });
    }
    
    setHasUserRated(userRatedFlag === 'true');
  }, [id, location.rating, location.totalReviews]);

  // Save rating data to localStorage
  const saveRatingData = (newRating: number, newTotal: number) => {
    localStorage.setItem(`location_${id}_ratings`, JSON.stringify({
      rating: newRating,
      totalReviews: newTotal
    }));
  };

  const handleRatingSubmit = () => {
    if (userRating > 0 && !hasUserRated) {
      // Calculate new average rating
      const currentTotal = locationRating.totalReviews;
      const currentSum = locationRating.rating * currentTotal;
      const newTotal = currentTotal + 1;
      const newAverage = (currentSum + userRating) / newTotal;
      
      // Update state
      const newRatingData = {
        rating: Math.round(newAverage * 10) / 10, // Round to 1 decimal place
        totalReviews: newTotal
      };
      setLocationRating(newRatingData);
      
      // Save to localStorage
      saveRatingData(newRatingData.rating, newRatingData.totalReviews);
      localStorage.setItem(`location_${id}_user_rated`, 'true');
      setHasUserRated(true);

      // Add review
      const newReview = {
        id: reviews.length + 1,
        name: "Anonymous User",
        rating: userRating,
        review: userReview,
        date: "Just now"
      };
      setReviews([newReview, ...reviews]);
      setUserRating(0);
      setUserReview("");
      
      // Show success toast
      toast({
        title: "Thank you for your rating!",
        description: `Your ${userRating}-star rating has been submitted.`,
      });
    }
  };

  const openLightbox = (image: string) => {
    setLightboxImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="fixed top-20 left-4 z-50">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate("/explore")}
          className="bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background/90"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Explore
        </Button>
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src={location.image}
          alt={location.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative text-center text-white z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            {location.name}
          </h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-6 w-6 ${
                    star <= Math.floor(locationRating.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-white/50'
                  }`}
                />
              ))}
            </div>
            <span className="text-xl font-semibold">{locationRating.rating}</span>
            <span className="text-white/80">({locationRating.totalReviews} reviews)</span>
          </div>
        </div>

        {/* Bookmark Button */}
        <Button
          variant="secondary"
          size="sm"
          className={`absolute top-24 right-4 z-10 ${
            isBookmarked ? 'bg-cultural-orange text-white' : 'bg-background/80 backdrop-blur-sm'
          }`}
          onClick={() => setIsBookmarked(!isBookmarked)}
        >
          <Bookmark className={`h-4 w-4 mr-2 ${isBookmarked ? 'fill-current' : ''}`} />
          {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </Button>
      </section>

      {/* Description Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            {location.description.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed mb-6 text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Info Panels */}
      <section className="py-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-cultural-green">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-cultural-green" />
                  How to Reach
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {location.howToReach}
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-cultural-orange">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-cultural-orange" />
                  Best Time to Visit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {location.bestTime}
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Hotel className="h-5 w-5 text-primary" />
                  Nearby Stays
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {location.nearbyStays}
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-accent">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Lightbulb className="h-5 w-5 text-accent" />
                  Tips & Info
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {location.tips}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 flex items-center justify-center gap-2">
            <Camera className="h-8 w-8 text-primary" />
            Photo Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {location.gallery.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg cursor-pointer group hover:scale-105 transition-transform duration-300"
                onClick={() => openLightbox(image)}
              >
                <img
                  src={image}
                  alt={`${location.name} gallery ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <Plus className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ratings & Reviews */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Ratings & Reviews</h2>
          
          {/* Add Review */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Share Your Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-sm font-medium mb-2">Your Rating</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className="focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-sm transition-all duration-200"
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => setUserRating(star)}
                    >
                      <Star
                        className={`h-8 w-8 transition-colors duration-200 ${
                          star <= (hoveredStar || userRating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-muted-foreground hover:text-yellow-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <Textarea
                  placeholder="Write your review here..."
                  value={userReview}
                  onChange={(e) => setUserReview(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
              
              <Button 
                onClick={handleRatingSubmit}
                disabled={userRating === 0 || hasUserRated}
                className="bg-cultural-green hover:bg-cultural-brown disabled:opacity-50"
              >
                <Send className="h-4 w-4 mr-2" />
                {hasUserRated ? 'Already Rated' : 'Submit Review'}
              </Button>
            </CardContent>
          </Card>

          {/* Reviews List */}
          <div className="space-y-6">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold">{review.name}</h4>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="text-muted-foreground">{review.review}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Location Map</h2>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src={location.mapEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${location.name} Location Map`}
            ></iframe>
          </div>
        </div>
      </section>

      {/* Add to Trip Plan CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Visit {location.name}?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Add this location to your trip plan and get personalized recommendations.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90 shadow-xl"
            onClick={() => navigate('/plan-trip')}
          >
            <Plus className="h-5 w-5 mr-2" />
            Add to Trip Plan
          </Button>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={lightboxImage}
              alt="Gallery image"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
      
      {/* Toast notifications */}
      <div id="toast-container" />
    </div>
  );
};

export default LocationDetail;