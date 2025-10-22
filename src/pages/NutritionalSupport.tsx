import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Clock,
  MapPin,
  UtensilsCrossed,
  Phone,
  MessageCircle,
  Send,
} from "lucide-react";

interface Meal {
  id: string;
  name: string;
  description: string;
  servings: string;
  allergies: string[];
  estimatedTime: string;
  image?: string;
}

const mockMeals: Meal[] = [
  {
    id: "1",
    name: "Chicken & Rice Bowl",
    description: "Grilled chicken with jasmine rice, steamed vegetables, and light garlic sauce",
    servings: "Single serving",
    allergies: ["Gluten", "Soy"],
    estimatedTime: "25-30 mins",
  },
  {
    id: "2",
    name: "Vegetable Pasta",
    description: "Penne pasta with seasonal vegetables, olive oil, and fresh herbs",
    servings: "Single serving",
    allergies: ["Gluten", "Dairy"],
    estimatedTime: "20-25 mins",
  },
  {
    id: "3",
    name: "Grilled Fish with Sides",
    description: "Grilled salmon with roasted potatoes and green beans",
    servings: "Single serving",
    allergies: ["Fish", "Dairy"],
    estimatedTime: "30-35 mins",
  },
  {
    id: "4",
    name: "Vegetarian Thali",
    description: "Mixed vegetables, dal, roti, rice, and yogurt",
    servings: "Single serving",
    allergies: ["Dairy", "Sesame"],
    estimatedTime: "25-30 mins",
  },
];

const NutritionalSupport = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("asap");
  const [customTime, setCustomTime] = useState("");
  const [dormRoom, setDormRoom] = useState("");
  const [contactlessDelivery, setContactlessDelivery] = useState(true);
  const [specialNotes, setSpecialNotes] = useState("");
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [contactMethod, setContactMethod] = useState<"phone" | "message" | null>(null);

  const handleMealSelect = (meal: Meal) => {
    setSelectedMeal(meal);
    setIsConfirmDialogOpen(true);
  };

  const handlePlaceOrder = () => {
    if (!dormRoom.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter your dorm room number",
        variant: "destructive",
      });
      return;
    }

    if (deliveryTime === "custom" && !customTime.trim()) {
      toast({
        title: "Missing Time",
        description: "Please specify your preferred delivery time",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Order Placed Successfully!",
      description: `Your ${selectedMeal?.name} will be delivered to ${dormRoom} shortly.`,
    });

    // Reset form
    setIsConfirmDialogOpen(false);
    setSelectedMeal(null);
    setDeliveryInstructions("");
    setDeliveryTime("asap");
    setCustomTime("");
    setDormRoom("");
    setContactlessDelivery(true);
    setSpecialNotes("");
  };

  const handleContact = (method: "phone" | "message") => {
    setContactMethod(method);
    if (method === "phone") {
      toast({
        title: "Calling Cafeteria",
        description: "Connecting you to the cafeteria... +1-555-CAFE-001",
      });
    } else {
      toast({
        title: "Chat Started",
        description: "You're connected with the cafeteria support team",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/")}
                className="hover:bg-primary/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  VITALINK
                </h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Nutritional Support</h2>
          <p className="text-muted-foreground">
            Can't make it to the cafeteria? We'll bring healthy meals to your dorm
          </p>
        </div>

        {/* Info Card */}
        <Card className="mb-8 shadow-soft border-0 bg-accent/5">
          <CardContent className="p-6">
            <div className="space-y-3">
              <p className="text-sm text-foreground font-medium">Why use Nutritional Support?</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary">✓</span>
                  Get nutritious meals delivered while you recover
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">✓</span>
                  Choose from today's pre-decided cafeteria menu
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">✓</span>
                  Specify delivery instructions and special requirements
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">✓</span>
                  Quick delivery with contactless options available
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Today's Meals */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4">Today's Available Meals</h3>
          <div className="space-y-4">
            {mockMeals.map((meal) => (
              <Card
                key={meal.id}
                className="shadow-soft border-0 hover-lift cursor-pointer overflow-hidden transition-all"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <UtensilsCrossed className="w-5 h-5 text-primary" />
                        <h4 className="text-lg font-bold text-card-foreground">
                          {meal.name}
                        </h4>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {meal.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="bg-muted/50">
                          <Clock className="w-3 h-3 mr-1" />
                          {meal.estimatedTime}
                        </Badge>
                        <Badge variant="outline" className="bg-muted/50">
                          {meal.servings}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <span className="font-medium">Allergens:</span>{" "}
                        {meal.allergies.join(", ")}
                      </div>
                    </div>
                    <Button
                      variant="hero"
                      className="whitespace-nowrap h-11"
                      onClick={() => handleMealSelect(meal)}
                    >
                      Order Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4">Need Help?</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              className="flex-1 h-11 shadow-soft"
              onClick={() => handleContact("phone")}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Cafeteria
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-11 shadow-soft"
              onClick={() => handleContact("message")}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat with Support
            </Button>
          </div>
        </div>
      </div>

      {/* Meal Order Dialog */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {selectedMeal?.name ? `Order: ${selectedMeal.name}` : "Place Order"}
            </DialogTitle>
          </DialogHeader>

          {selectedMeal && (
            <div className="space-y-6">
              {/* Meal Summary */}
              <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Meal:</span> {selectedMeal.name}
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-foreground">Estimated Time:</span>{" "}
                  {selectedMeal.estimatedTime}
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Description:</span>{" "}
                  {selectedMeal.description}
                </p>
              </div>

              {/* Delivery Information */}
              <div className="space-y-4">
                <h3 className="font-semibold">Delivery Information</h3>

                {/* Dorm Room */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Dorm Room Number <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                    <Input
                      type="text"
                      placeholder="e.g., 234-B, North Wing"
                      value={dormRoom}
                      onChange={(e) => setDormRoom(e.target.value)}
                      className="pl-10 h-11"
                    />
                  </div>
                </div>

                {/* Delivery Instructions */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Delivery Instructions
                  </label>
                  <Textarea
                    placeholder="e.g., Leave at door, use side entrance, check if room is open..."
                    value={deliveryInstructions}
                    onChange={(e) => setDeliveryInstructions(e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>

                {/* Contactless Delivery */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="contactless"
                    checked={contactlessDelivery}
                    onChange={(e) => setContactlessDelivery(e.target.checked)}
                    className="w-4 h-4 rounded border-border"
                  />
                  <label htmlFor="contactless" className="text-sm font-medium cursor-pointer">
                    Prefer contactless delivery
                  </label>
                </div>
              </div>

              {/* Delivery Time */}
              <div className="space-y-4">
                <h3 className="font-semibold">Delivery Time</h3>

                <div className="flex gap-3">
                  <Button
                    variant={deliveryTime === "asap" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => setDeliveryTime("asap")}
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    ASAP (Recommended)
                  </Button>
                  <Button
                    variant={deliveryTime === "custom" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => setDeliveryTime("custom")}
                  >
                    Choose Time
                  </Button>
                </div>

                {deliveryTime === "custom" && (
                  <Input
                    type="time"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="h-11"
                  />
                )}
              </div>

              {/* Special Notes */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Special Notes (Optional)
                </label>
                <Textarea
                  placeholder="Mention any dietary restrictions, health conditions, or special requirements..."
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              {/* Order Summary */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3 text-sm">Order Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Meal:</span>
                      <span className="font-medium">{selectedMeal.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Room:</span>
                      <span className="font-medium">{dormRoom || "Not specified"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivery:</span>
                      <span className="font-medium">
                        {deliveryTime === "asap"
                          ? "ASAP"
                          : customTime || "Not specified"}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-primary/10">
                      <span className="font-semibold">Status:</span>
                      <Badge variant="outline" className="bg-primary/10">
                        Ready to Order
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsConfirmDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="hero"
                  className="flex-1"
                  onClick={handlePlaceOrder}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Place Order
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default NutritionalSupport;
