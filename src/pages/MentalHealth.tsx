import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  ArrowLeft,
  Smile,
  Meh,
  Frown,
  Moon,
  Brain,
  Wind,
  Sparkles,
  Play,
  Clock,
  HeartHandshake,
} from "lucide-react";
import meditationImg from "@/assets/meditation-card.png";
import anxietyImg from "@/assets/anxiety-card.png";
import sleepImg from "@/assets/sleep-card.png";
import selfcareImg from "@/assets/selfcare-card.png";

interface MoodOption {
  emoji: string;
  label: string;
  color: string;
}

interface ActivityCard {
  id: string;
  title: string;
  description: string;
  duration: string;
  image: string;
  bgColor: string;
}

const moodOptions: MoodOption[] = [
  { emoji: "😊", label: "Great", color: "bg-success/20 hover:bg-success/30" },
  { emoji: "🙂", label: "Good", color: "bg-primary/20 hover:bg-primary/30" },
  { emoji: "😐", label: "Okay", color: "bg-accent/20 hover:bg-accent/30" },
  { emoji: "😟", label: "Low", color: "bg-secondary/20 hover:bg-secondary/30" },
  { emoji: "😢", label: "Struggling", color: "bg-muted hover:bg-muted/80" },
];

const activities: ActivityCard[] = [
  {
    id: "meditation",
    title: "Meditation",
    description: "Guided mindfulness sessions",
    duration: "10-20 min",
    image: meditationImg,
    bgColor: "bg-[#A8C5E8]",
  },
  {
    id: "anxiety",
    title: "Anxiety Relief",
    description: "Calm your mind and body",
    duration: "15 min",
    image: anxietyImg,
    bgColor: "bg-[#F4D5A6]",
  },
  {
    id: "sleep",
    title: "Sleep Better",
    description: "Relaxing bedtime routines",
    duration: "20-30 min",
    image: sleepImg,
    bgColor: "bg-[#B8D4C8]",
  },
  {
    id: "selfcare",
    title: "Self-Care",
    description: "Nurture your wellbeing",
    duration: "Anytime",
    image: selfcareImg,
    bgColor: "bg-[#F5C2D1]",
  },
];

const MentalHealth = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const handleMoodSelect = (mood: MoodOption) => {
    setSelectedMood(mood.label);
    toast({
      title: "Mood Recorded",
      description: `You're feeling ${mood.label.toLowerCase()} today. We're here to support you.`,
    });
  };

  const handleActivityClick = (activity: ActivityCard) => {
    toast({
      title: activity.title,
      description: `Starting ${activity.description.toLowerCase()}...`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] via-background to-[#F3E5F5]">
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
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A8C5E8] to-[#F5C2D1] flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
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
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold mb-2">Mental Wellness</h2>
          <p className="text-lg text-muted-foreground">
            Empower your mind, elevate your life
          </p>
        </div>

        {/* Mood Tracker */}
        <Card className="mb-8 shadow-soft border-0 overflow-hidden animate-slide-up">
          <CardContent className="p-6">
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-2">How are you feeling today?</h3>
              <p className="text-sm text-muted-foreground">
                Track your emotional wellbeing
              </p>
            </div>

            <div className="flex justify-between gap-2">
              {moodOptions.map((mood) => (
                <button
                  key={mood.label}
                  onClick={() => handleMoodSelect(mood)}
                  className={`flex-1 aspect-square rounded-2xl ${mood.color} flex flex-col items-center justify-center gap-2 transition-all hover:scale-105 ${
                    selectedMood === mood.label ? "ring-2 ring-primary scale-105" : ""
                  }`}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-xs font-medium text-foreground">{mood.label}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activities Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">What do you want to work on today?</h3>
            <Button variant="link" className="text-primary">
              See all
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {activities.map((activity, index) => (
              <Card
                key={activity.id}
                className="hover-lift cursor-pointer border-0 shadow-soft overflow-hidden group"
                onClick={() => handleActivityClick(activity)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  <div className={`${activity.bgColor} aspect-[4/3] relative overflow-hidden`}>
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-2">
                      <Play className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold mb-1">{activity.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{activity.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{activity.duration}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Access Features */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card
            className="hover-lift cursor-pointer border-0 shadow-soft"
            onClick={() =>
              toast({
                title: "Breathing Exercise",
                description: "Starting calming breathing exercise...",
              })
            }
          >
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#A8C5E8] to-[#B8D4C8] flex items-center justify-center mx-auto mb-3">
                <Wind className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-bold mb-1">Breathing</h4>
              <p className="text-xs text-muted-foreground">Calm your nervous system</p>
            </CardContent>
          </Card>

          <Card
            className="hover-lift cursor-pointer border-0 shadow-soft"
            onClick={() =>
              toast({
                title: "Daily Journal",
                description: "Opening your private journal...",
              })
            }
          >
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#F4D5A6] to-[#F5C2D1] flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-bold mb-1">Journal</h4>
              <p className="text-xs text-muted-foreground">Reflect on your thoughts</p>
            </CardContent>
          </Card>

          <Card
            className="hover-lift cursor-pointer border-0 shadow-soft"
            onClick={() =>
              toast({
                title: "Talk to Therapist",
                description: "Connecting you with a professional...",
              })
            }
          >
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#B8D4C8] to-[#A8C5E8] flex items-center justify-center mx-auto mb-3">
                <HeartHandshake className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-bold mb-1">Therapist</h4>
              <p className="text-xs text-muted-foreground">Professional support</p>
            </CardContent>
          </Card>
        </div>

        {/* Crisis Support Banner */}
        <Card className="bg-gradient-to-r from-emergency/10 to-secondary/10 border-0 shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold mb-1 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-emergency" />
                  Need immediate support?
                </h4>
                <p className="text-sm text-muted-foreground">
                  24/7 crisis counselors are here for you
                </p>
              </div>
              <Button
                variant="emergency"
                onClick={() =>
                  toast({
                    title: "Connecting to Crisis Support",
                    description: "A counselor will be with you shortly...",
                    variant: "destructive",
                  })
                }
              >
                Get Help Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MentalHealth;
