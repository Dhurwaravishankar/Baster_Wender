import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Smartphone, Building2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PaymentDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (transactionId: string) => void;
  amount: number;
  bookingDetails: {
    fullName: string;
    email: string;
    destination: string;
    numberOfTravelers: number;
  };
}

export const PaymentDialog = ({ open, onClose, onSuccess, amount, bookingDetails }: PaymentDialogProps) => {
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [loading, setLoading] = useState(false);
  
  // Payment form states
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [bankName, setBankName] = useState("");

  const handlePayment = async () => {
    setLoading(true);

    // Validate based on payment method
    if (paymentMethod === "upi" && !upiId) {
      toast({
        title: "Validation Error",
        description: "Please enter your UPI ID",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    if (paymentMethod === "card" && (!cardNumber || !cardExpiry || !cardCvv)) {
      toast({
        title: "Validation Error",
        description: "Please fill all card details",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    if (paymentMethod === "netbanking" && !bankName) {
      toast({
        title: "Validation Error",
        description: "Please select your bank",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Generate transaction ID
      const transactionId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      toast({
        title: "Payment Successful!",
        description: `Transaction ID: ${transactionId}`,
      });

      onSuccess(transactionId);
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl bg-gradient-to-r from-cultural-orange to-accent bg-clip-text text-transparent">
            Complete Payment
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 sm:space-y-6">
          {/* Amount Display */}
          <div className="bg-gradient-to-br from-cultural-orange/10 to-accent/10 p-4 rounded-lg border-2 border-cultural-orange/20 shadow-lg">
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cultural-orange to-accent bg-clip-text text-transparent">
              ₹{amount.toLocaleString()}
            </p>
          </div>

          {/* Booking Summary */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span className="font-medium">{bookingDetails.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Destination:</span>
              <span className="font-medium">{bookingDetails.destination}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Travelers:</span>
              <span className="font-medium">{bookingDetails.numberOfTravelers}</span>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="space-y-3">
            <Label>Select Payment Method</Label>
            <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
              <div className="flex items-center space-x-2 border-2 rounded-lg p-3 cursor-pointer hover:bg-gradient-to-r hover:from-cultural-orange/10 hover:to-accent/10 transition-all duration-300 hover:border-cultural-orange/30">
                <RadioGroupItem value="upi" id="upi" />
                <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Smartphone className="w-4 h-4 text-cultural-orange" />
                  UPI / QR Code
                </Label>
              </div>
              <div className="flex items-center space-x-2 border-2 rounded-lg p-3 cursor-pointer hover:bg-gradient-to-r hover:from-cultural-orange/10 hover:to-accent/10 transition-all duration-300 hover:border-cultural-orange/30">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                  <CreditCard className="w-4 h-4 text-cultural-orange" />
                  Credit / Debit Card
                </Label>
              </div>
              <div className="flex items-center space-x-2 border-2 rounded-lg p-3 cursor-pointer hover:bg-gradient-to-r hover:from-cultural-orange/10 hover:to-accent/10 transition-all duration-300 hover:border-cultural-orange/30">
                <RadioGroupItem value="netbanking" id="netbanking" />
                <Label htmlFor="netbanking" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Building2 className="w-4 h-4 text-cultural-orange" />
                  Net Banking
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Payment Details Forms */}
          {paymentMethod === "upi" && (
            <div className="space-y-3">
              <Label htmlFor="upiId">UPI ID</Label>
              <Input
                id="upiId"
                placeholder="example@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
              <div className="bg-gradient-to-br from-cultural-orange/10 to-accent/10 p-4 rounded-lg text-center border border-cultural-orange/20">
                <p className="text-sm text-muted-foreground mb-2">Scan QR Code</p>
                <div className="w-32 h-32 bg-card mx-auto border-2 border-cultural-orange/30 rounded-lg flex items-center justify-center">
                  <p className="text-xs text-muted-foreground">QR Code</p>
                </div>
              </div>
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  maxLength={19}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="cardExpiry">Expiry (MM/YY)</Label>
                  <Input
                    id="cardExpiry"
                    placeholder="12/25"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    maxLength={5}
                  />
                </div>
                <div>
                  <Label htmlFor="cardCvv">CVV</Label>
                  <Input
                    id="cardCvv"
                    type="password"
                    placeholder="123"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    maxLength={3}
                  />
                </div>
              </div>
            </div>
          )}

          {paymentMethod === "netbanking" && (
            <div className="space-y-3">
              <Label htmlFor="bankName">Select Your Bank</Label>
              <select
                id="bankName"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="">Choose a bank</option>
                <option value="sbi">State Bank of India</option>
                <option value="hdfc">HDFC Bank</option>
                <option value="icici">ICICI Bank</option>
                <option value="axis">Axis Bank</option>
                <option value="kotak">Kotak Mahindra Bank</option>
                <option value="pnb">Punjab National Bank</option>
              </select>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="w-full sm:flex-1 min-h-[44px]"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={loading}
              className="w-full sm:flex-1 min-h-[48px] bg-gradient-to-r from-cultural-orange to-accent hover:from-accent hover:to-cultural-orange shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                `Pay ₹${amount.toLocaleString()}`
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
