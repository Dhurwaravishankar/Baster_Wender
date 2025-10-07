import { CheckCircle2, Download, Home, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

interface PaymentConfirmationScreenProps {
  bookingId: string;
  transactionId: string;
  destination: string;
  amount: number;
  numberOfTravelers: number;
  onDownloadReceipt: () => void;
}

export const PaymentConfirmationScreen = ({
  bookingId,
  transactionId,
  destination,
  amount,
  numberOfTravelers,
  onDownloadReceipt,
}: PaymentConfirmationScreenProps) => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <Card className="max-w-lg w-full p-6 sm:p-8 space-y-6 border-2 border-primary/20 shadow-2xl">
        {/* Success Icon with Animation */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cultural-orange to-accent rounded-full blur-xl opacity-50 animate-pulse"></div>
            <CheckCircle2 className="w-20 h-20 text-cultural-orange relative animate-scale-in" />
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cultural-orange to-accent bg-clip-text text-transparent">
            Payment Successful!
          </h2>
          <p className="text-muted-foreground">
            Your booking has been confirmed
          </p>
        </div>

        {/* Booking Details */}
        <div className="space-y-4 bg-gradient-to-br from-cultural-orange/5 to-accent/5 rounded-lg p-4 sm:p-6 border border-primary/10">
          <div className="flex justify-between items-center py-2 border-b border-primary/10">
            <span className="text-muted-foreground">Festival/Destination</span>
            <span className="font-semibold text-foreground">{destination}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-primary/10">
            <span className="text-muted-foreground">Total Amount Paid</span>
            <span className="font-bold text-xl text-cultural-orange">₹{amount.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-primary/10">
            <span className="text-muted-foreground">Number of Travelers</span>
            <span className="font-semibold text-foreground">{numberOfTravelers}</span>
          </div>
          
          <div className="flex justify-between items-center py-2">
            <span className="text-muted-foreground">Transaction ID</span>
            <span className="font-mono text-sm font-semibold text-foreground break-all text-right ml-2">
              {transactionId}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={onDownloadReceipt}
            className="w-full min-h-[48px] bg-gradient-to-r from-cultural-orange to-accent hover:from-accent hover:to-cultural-orange text-white shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Receipt (PDF)
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="min-h-[48px] border-2"
              size="lg"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            
            <Button
              onClick={() => navigate("/plan-trip")}
              variant="outline"
              className="min-h-[48px] border-2"
              size="lg"
            >
              <Calendar className="w-4 h-4 mr-2" />
              View Booking
            </Button>
          </div>
        </div>

        {/* Booking ID Reference */}
        <p className="text-center text-xs text-muted-foreground">
          Booking ID: <span className="font-mono font-semibold">{bookingId}</span>
        </p>
      </Card>
    </div>
  );
};
