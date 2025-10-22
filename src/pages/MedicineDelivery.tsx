import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Search,
  ArrowLeft,
  ShoppingCart,
  Pill,
  Heart,
  Package,
  Truck,
  MapPin,
  Clock,
  Plus,
  Minus,
  CheckCircle2,
} from "lucide-react";

interface Medicine {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
  image: string;
}

const Index = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [view, setView] = useState<"catalog" | "cart" | "tracking">("catalog");
  const [orderStatus, setOrderStatus] = useState("processing");

  const categories = ["All", "Pain Relief", "Vitamins", "Antibiotics", "Heart Care", "Diabetes"];

  const medicines: Medicine[] = [
    {
      id: "1",
      name: "Paracetamol 500mg",
      description: "Pain relief and fever reducer. Take 1-2 tablets every 4-6 hours as needed.",
      price: 120,
      category: "Pain Relief",
      inStock: true,
      image: "💊",
    },
    {
      id: "2",
      name: "Vitamin D3 2000IU",
      description: "Essential vitamin for bone health and immune system support.",
      price: 180,
      category: "Vitamins",
      inStock: true,
      image: "💊",
    },
    {
      id: "3",
      name: "Amoxicillin 500mg",
      description: "Antibiotic for bacterial infections. Prescription required.",
      price: 199,
      category: "Antibiotics",
      inStock: true,
      image: "💊",
    },
    {
      id: "4",
      name: "Aspirin 100mg",
      description: "Blood thinner and pain relief. Consult doctor before use.",
      price: 145,
      category: "Heart Care",
      inStock: true,
      image: "💊",
    },
    {
      id: "5",
      name: "Metformin 850mg",
      description: "Diabetes medication to control blood sugar levels.",
      price: 190,
      category: "Diabetes",
      inStock: true,
      image: "💊",
    },
    {
      id: "6",
      name: "Ibuprofen 400mg",
      description: "Anti-inflammatory and pain relief medication.",
      price: 135,
      category: "Pain Relief",
      inStock: true,
      image: "💊",
    },
  ];

  const filteredMedicines = medicines.filter((med) => {
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || med.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (medicineId: string) => {
    setCart((prev) => ({
      ...prev,
      [medicineId]: (prev[medicineId] || 0) + 1,
    }));
    toast({
      title: "Added to cart",
      description: "Medicine added successfully",
    });
  };

  const removeFromCart = (medicineId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[medicineId] > 1) {
        newCart[medicineId]--;
      } else {
        delete newCart[medicineId];
      }
      return newCart;
    });
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const medicine = medicines.find((m) => m.id === id);
      return sum + (medicine?.price || 0) * qty;
    }, 0);
  };

  const handleCheckout = () => {
    setView("tracking");
    setOrderStatus("confirmed");
    toast({
      title: "Order Placed!",
      description: "Your medicines are being prepared for delivery",
    });

    // Simulate order status progression
    setTimeout(() => setOrderStatus("packed"), 3000);
    setTimeout(() => setOrderStatus("shipped"), 6000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gradient-card flex items-center justify-center">
                  <Pill className="w-6 h-6 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">Medicine Delivery</h1>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => setView(view === "cart" ? "catalog" : "cart")}
              className="relative"
            >
              <ShoppingCart className="w-5 h-5" />
              {getTotalItems() > 0 && (
                <Badge className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0 flex items-center justify-center bg-emergency text-emergency-foreground">
                  {getTotalItems()}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {view === "catalog" && (
          <div className="space-y-8 animate-fade-in">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search medicines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg rounded-2xl bg-card shadow-soft"
              />
            </div>

            {/* Categories */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Medicine Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMedicines.map((medicine) => (
                <Card
                  key={medicine.id}
                  className="hover-lift cursor-pointer bg-card shadow-soft border-0 overflow-hidden group"
                >
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-card flex items-center justify-center text-4xl">
                          {medicine.image}
                        </div>
                        <Badge
                          variant={medicine.inStock ? "default" : "secondary"}
                          className="rounded-full"
                        >
                          {medicine.inStock ? "In Stock" : "Out of Stock"}
                        </Badge>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-card-foreground mb-1">
                          {medicine.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {medicine.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <span className="text-2xl font-bold text-primary">
                            ₹{medicine.price}
                          </span>
                        </div>
                        <Button
                          onClick={() => addToCart(medicine.id)}
                          disabled={!medicine.inStock}
                          size="sm"
                          className="rounded-full"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {view === "cart" && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold">Your Cart</h2>

            {Object.keys(cart).length === 0 ? (
              <Card className="p-12 text-center">
                <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-xl text-muted-foreground">Your cart is empty</p>
                <Button
                  onClick={() => setView("catalog")}
                  variant="hero"
                  className="mt-6"
                >
                  Browse Medicines
                </Button>
              </Card>
            ) : (
              <>
                <div className="space-y-4">
                  {Object.entries(cart).map(([id, quantity]) => {
                    const medicine = medicines.find((m) => m.id === id);
                    if (!medicine) return null;

                    return (
                      <Card key={id} className="p-6">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-xl bg-gradient-card flex items-center justify-center text-3xl flex-shrink-0">
                            {medicine.image}
                          </div>
                          <div className="flex-grow">
                            <h3 className="text-lg font-bold">{medicine.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              ₹{medicine.price} each
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => removeFromCart(id)}
                              className="rounded-full h-8 w-8"
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="text-lg font-semibold w-8 text-center">
                              {quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => addToCart(id)}
                              className="rounded-full h-8 w-8"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-primary">
                              ₹{(medicine.price * quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>

                <Card className="p-6 bg-gradient-card">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl font-semibold">Total</span>
                    <span className="text-3xl font-bold text-primary">
                      ₹{getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                  <Button
                    onClick={handleCheckout}
                    variant="hero"
                    size="lg"
                    className="w-full"
                  >
                    <Package className="w-5 h-5 mr-2" />
                    Proceed to Checkout
                  </Button>
                </Card>
              </>
            )}
          </div>
        )}

        {view === "tracking" && (
          <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
            <div className="text-center space-y-2">
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto" />
              <h2 className="text-3xl font-bold">Order Confirmed!</h2>
              <p className="text-muted-foreground">Order #MD{Math.floor(Math.random() * 10000)}</p>
            </div>

            <Card className="p-6 bg-gradient-card">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold">Delivery Address</p>
                    <p className="text-sm text-muted-foreground">
                      123 Health Street, Medical District
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold">Estimated Delivery</p>
                    <p className="text-sm text-muted-foreground">
                      30-45 minutes
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-6">Order Status</h3>
              <div className="space-y-4">
                {[
                  { status: "confirmed", label: "Order Confirmed", icon: CheckCircle2 },
                  { status: "packed", label: "Order Packed", icon: Package },
                  { status: "shipped", label: "Out for Delivery", icon: Truck },
                  { status: "delivered", label: "Delivered", icon: Heart },
                ].map((step, index) => {
                  const isActive =
                    (step.status === "confirmed" && ["confirmed", "packed", "shipped", "delivered"].includes(orderStatus)) ||
                    (step.status === "packed" && ["packed", "shipped", "delivered"].includes(orderStatus)) ||
                    (step.status === "shipped" && ["shipped", "delivered"].includes(orderStatus)) ||
                    (step.status === "delivered" && orderStatus === "delivered");

                  return (
                    <div key={step.status} className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <step.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-grow">
                        <p
                          className={`font-semibold ${
                            isActive ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                      {isActive && (
                        <Badge className="bg-primary text-primary-foreground">
                          Active
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>

            <Button
              onClick={() => navigate("/")}
              variant="outline"
              size="lg"
              className="w-full"
            >
              Back to Home
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
