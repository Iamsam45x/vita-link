import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/FeatureCard";
import { StatCard } from "@/components/StatCard";
import { useToast } from "@/hooks/use-toast";
import {
  Activity,
  Heart,
  Pill,
  Calendar,
  Phone,
  Stethoscope,
  Users,
  Clock,
  AlertCircle,
  Bell,
  Truck,
  Brain,
  Shield,
  Apple,
  BedDouble,
  Dna,
} from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";
import consultationIcon from "@/assets/consultation-icon.png";
import mentalHealthIcon from "@/assets/mental-health-icon.png";
import deliveryIcon from "@/assets/delivery-icon.png";

const Index = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const handleFeatureClick = (feature: string) => {
    setActiveFeature(feature);

    // Navigate to login page for Get Started
    if (feature === "Get Started") {
      navigate("/login");
      return;
    }

    // Navigate to appointments page when relevant features are clicked
    if (feature === "Appointment Booking" || feature === "Book Appointment") {
      navigate("/appointments");
      return;
    }

    // Navigate to mental health page
    if (feature === "Mental Health") {
      navigate("/mental-health");
      return;
    }

    // Navigate to medicine delivery page
    if (feature === "Medicine Delivery") {
      navigate("/medicine-delivery");
      return;
    }

    // Navigate to medication reminders page
    if (feature === "Medication Reminders") {
      navigate("/medication-reminders");
      return;
    }

    // Navigate to nutritional support page
    if (feature === "Nutritional Support") {
      navigate("/nutritional-support");
      return;
    }

    toast({
      title: `${feature} Selected`,
      description: `Opening ${feature.toLowerCase()} interface...`,
    });
  };

  const handleEmergency = () => {
    toast({
      title: "🚨 Emergency Support Activated",
      description: "Connecting you to 24/7 crisis intervention team...",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                VITALINK
              </h1>
            </div>
            <Button variant="emergency" size="lg" onClick={handleEmergency}>
              <AlertCircle className="w-5 h-5" />
              Emergency Help
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
                Your Complete Healthcare
                <span className="block bg-gradient-hero bg-clip-text text-transparent">
                  Companion
                </span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                24/7 medical support, expert consultations, and personalized care - all at your fingertips.
              </p>
              <div className="flex gap-4">
                <Button variant="hero" size="lg" onClick={() => handleFeatureClick("Book Appointment")}>
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </Button>
                <Button variant="outline" size="lg" onClick={() => handleFeatureClick("Consultation")}>
                  <Phone className="w-5 h-5" />
                  Start Consultation
                </Button>
              </div>
            </div>
            <div className="relative animate-slide-up">
              <img
                src={heroImage}
                alt="Healthcare professionals"
                className="rounded-2xl shadow-large"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-scale-in">
            <StatCard icon={Users} value="10K+" label="Active Patients" trend="+15% this month" />
            <StatCard icon={Stethoscope} value="500+" label="Expert Doctors" />
            <StatCard icon={Clock} value="24/7" label="Support Available" />
            <StatCard icon={Activity} value="98%" label="Satisfaction Rate" trend="+3% increase" />
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Comprehensive Healthcare Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for complete health management in one platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up">
            <FeatureCard
              icon={Phone}
              title="Video Consultations"
              description="Connect with expert doctors instantly through secure video calls. Get professional medical advice from the comfort of your home."
              onClick={() => handleFeatureClick("Video Consultation")}
              image={consultationIcon}
            />
            <FeatureCard
              icon={Truck}
              title="Medicine Delivery"
              description="Order prescribed medications and get them delivered to your doorstep. Fast, reliable, and hassle-free pharmacy service."
              onClick={() => handleFeatureClick("Medicine Delivery")}
              image={deliveryIcon}
            />
            <FeatureCard
              icon={Brain}
              title="Mental Health Support"
              description="Access professional mental health counseling and therapy. Your emotional wellbeing matters to us."
              onClick={() => handleFeatureClick("Mental Health")}
              image={mentalHealthIcon}
            />
            <FeatureCard
              icon={Calendar}
              title="Appointment Booking"
              description="Schedule appointments with specialists at your preferred time. Manage all your healthcare visits in one place."
              onClick={() => handleFeatureClick("Appointment Booking")}
            />
            <FeatureCard
              icon={Bell}
              title="Medication Reminders"
              description="Never miss a dose with smart medication reminders. Stay compliant with your treatment plan effortlessly."
              onClick={() => handleFeatureClick("Medication Reminders")}
            />
            <FeatureCard
              icon={Heart}
              title="Chronic Care Management"
              description="Specialized programs for managing chronic conditions. Continuous monitoring and personalized care plans."
              onClick={() => handleFeatureClick("Chronic Care")}
            />
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Specialized Care Programs</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced healthcare solutions tailored to your specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={AlertCircle}
              title="24/7 Crisis Intervention"
              description="Immediate emergency support available round the clock for urgent medical situations."
              onClick={() => handleFeatureClick("Crisis Intervention")}
            />
            <FeatureCard
              icon={Apple}
              title="Nutritional Support"
              description="Expert dietary guidance and nutritional deficiency management for optimal health."
              onClick={() => handleFeatureClick("Nutritional Support")}
            />
            <FeatureCard
              icon={BedDouble}
              title="Post-Hospital Care"
              description="Comprehensive recovery support and monitoring after hospitalization."
              onClick={() => handleFeatureClick("Post-Hospital Care")}
            />
            <FeatureCard
              icon={Dna}
              title="Pharmacogenetic Safety"
              description="Personalized medication safety based on your genetic profile."
              onClick={() => handleFeatureClick("Pharmacogenetic Safety")}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Start Your Health Journey?</h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of satisfied patients experiencing better healthcare with VITALINK
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button variant="hero" size="lg" onClick={() => handleFeatureClick("Get Started")}>
                <Users className="w-5 h-5" />
                Get Started Now
              </Button>
              <Button variant="outline" size="lg" onClick={() => handleFeatureClick("Learn More")}>
                <Shield className="w-5 h-5" />
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              VITALINK
            </span>
          </div>
          <p className="text-muted-foreground">
            Your trusted partner in comprehensive healthcare
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © 2024 VITALINK. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
