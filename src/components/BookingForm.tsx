import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CalendarDays, Users, MapPin, Phone, Mail, User, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { PaymentDialog } from "./PaymentDialog";
import { generateReceipt } from "@/lib/generateReceipt";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { PaymentConfirmationScreen } from "./PaymentConfirmationScreen";
import { XCircle } from "lucide-react";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  destination: z.string().min(1, "Please select a destination"),
  startDate: z.date({
    required_error: "Please select a start date",
  }),
  endDate: z.date({
    required_error: "Please select an end date",
  }),
  numberOfTravelers: z.number().min(1, "At least 1 traveler is required").max(20, "Maximum 20 travelers allowed"),
  specialRequirements: z.string().optional(),
}).refine((data) => data.endDate > data.startDate, {
  message: "End date must be after start date",
  path: ["endDate"],
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  onSuccess?: (bookingId: string) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ onSuccess }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showPayment, setShowPayment] = React.useState(false);
  const [currentBookingData, setCurrentBookingData] = React.useState<any>(null);
  const [paymentSuccess, setPaymentSuccess] = React.useState(false);
  const [receiptData, setReceiptData] = React.useState<any>(null);
  const [paymentError, setPaymentError] = React.useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      destination: "",
      numberOfTravelers: 1,
      specialRequirements: "",
    },
  });

  const calculateAmount = (travelers: number) => {
    const basePrice = 5000; // Base price per traveler
    return basePrice * travelers;
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    
    try {
      const { data: result, error } = await supabase.functions.invoke('book-trip', {
        body: {
          ...data,
          startDate: data.startDate.toISOString(),
          endDate: data.endDate.toISOString(),
        }
      });

      if (error) throw error;

      // Store booking data and show payment dialog
      setCurrentBookingData({
        ...data,
        bookingId: result.bookingId,
        amount: calculateAmount(data.numberOfTravelers)
      });
      setShowPayment(true);
      setIsSubmitting(false);
    } catch (error) {
      console.error('Booking error:', error);
      toast({
        title: "Booking Failed",
        description: "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  };

  const handlePaymentSuccess = (transactionId: string) => {
    setShowPayment(false);
    setPaymentSuccess(true);
    setPaymentError(false);

    const receipt = {
      bookingId: currentBookingData.bookingId,
      transactionId,
      fullName: currentBookingData.fullName,
      email: currentBookingData.email,
      phone: currentBookingData.phone,
      destination: currentBookingData.destination,
      startDate: format(currentBookingData.startDate, "PPP"),
      endDate: format(currentBookingData.endDate, "PPP"),
      numberOfTravelers: currentBookingData.numberOfTravelers,
      amount: currentBookingData.amount,
      paymentDate: format(new Date(), "PPP"),
    };

    setReceiptData(receipt);
    form.reset();
    onSuccess?.(currentBookingData.bookingId);
  };

  const handlePaymentError = () => {
    setShowPayment(false);
    setPaymentError(true);
    setPaymentSuccess(false);
  };

  const handleRetryPayment = () => {
    setPaymentError(false);
    setShowPayment(true);
  };

  const handleDownloadReceipt = () => {
    if (receiptData) {
      generateReceipt(receiptData);
      toast({
        title: "Receipt Downloaded",
        description: "Your receipt has been downloaded successfully.",
      });
    }
  };

  return (
    <>
      {paymentSuccess && receiptData && (
        <PaymentConfirmationScreen
          bookingId={receiptData.bookingId}
          transactionId={receiptData.transactionId}
          destination={receiptData.destination}
          amount={receiptData.amount}
          numberOfTravelers={receiptData.numberOfTravelers}
          onDownloadReceipt={handleDownloadReceipt}
        />
      )}

      {paymentError && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="max-w-md w-full p-6 sm:p-8 bg-card rounded-lg shadow-2xl border-2 border-destructive/20 space-y-6">
            <div className="flex justify-center">
              <XCircle className="w-20 h-20 text-destructive animate-scale-in" />
            </div>
            
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-destructive">
                Payment Failed
              </h2>
              <p className="text-muted-foreground">
                There was an error processing your payment. Please try again.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleRetryPayment}
                className="w-full min-h-[48px] bg-gradient-to-r from-cultural-orange to-accent hover:from-accent hover:to-cultural-orange"
                size="lg"
              >
                Retry Payment
              </Button>
              <Button
                onClick={() => setPaymentError(false)}
                variant="outline"
                className="w-full min-h-[48px]"
                size="lg"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-card rounded-lg shadow-lg border">

        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Book Your Trip</h2>
          <p className="text-sm sm:text-base text-muted-foreground">Fill in your details to confirm your booking</p>
        </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Full Name
                  </FormLabel>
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
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter your email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your phone number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="destination"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Destination
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Enter destination" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Travel Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" />
                    Start Date
                  </FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarDays className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" />
                    End Date
                  </FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarDays className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="numberOfTravelers"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Number of Travelers
                </FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min="1"
                    max="20"
                    placeholder="Enter number of travelers"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="specialRequirements"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Special Requirements (Optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Any special requests, dietary requirements, or accessibility needs..."
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full min-h-[44px]"
            variant="cultural"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing Booking..." : "Proceed to Payment"}
          </Button>
        </form>
      </Form>
      </div>

      {currentBookingData && (
        <PaymentDialog
          open={showPayment}
          onClose={() => setShowPayment(false)}
          onSuccess={handlePaymentSuccess}
          amount={currentBookingData.amount}
          bookingDetails={{
            fullName: currentBookingData.fullName,
            email: currentBookingData.email,
            destination: currentBookingData.destination,
            numberOfTravelers: currentBookingData.numberOfTravelers,
          }}
        />
      )}
    </>
  );
};

export default BookingForm;