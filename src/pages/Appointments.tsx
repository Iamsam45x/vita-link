import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import {
  Search,
  Calendar,
  Phone,
  MessageCircle,
  Video,
  User,
  Heart,
  ArrowLeft,
  Clock,
  SlidersHorizontal,
  Send,
  Sunrise,
  Sunset,
  Sun,
  Moon,
} from "lucide-react";

interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "approved" | "pending" | "completed";
  visitType: "video" | "in-person";
  doctorImage?: string;
}

const mockAppointments: Appointment[] = [
  {
    id: "1",
    doctorName: "Dr. Sarah Johnson",
    specialty: "Primary care doctor",
    date: "12 Nov, 2024",
    time: "09:00 am",
    status: "approved",
    visitType: "video",
  },
  {
    id: "2",
    doctorName: "Dr. Alan Smith",
    specialty: "Primary care doctor",
    date: "12 Nov, 2024",
    time: "09:00 am",
    status: "pending",
    visitType: "in-person",
  },
  {
    id: "3",
    doctorName: "Dr. Emily Chen",
    specialty: "Cardiologist",
    date: "10 Nov, 2024",
    time: "02:30 pm",
    status: "completed",
    visitType: "video",
  },
  {
    id: "4",
    doctorName: "Dr. Michael Brown",
    specialty: "Dermatologist",
    date: "15 Nov, 2024",
    time: "11:00 am",
    status: "approved",
    visitType: "in-person",
  },
];

const Appointments = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [appointments] = useState<Appointment[]>(mockAppointments);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedService, setSelectedService] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [message, setMessage] = useState("");

  const filteredAppointments = appointments.filter(
    (apt) =>
      apt.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-success/10 text-success border-success/20";
      case "pending":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "completed":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "pending":
        return "Pending Confirmation";
      case "completed":
        return "Completed";
      default:
        return status;
    }
  };

  const handleMessage = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsDialogOpen(true);
  };

  const handleSendMessage = () => {
    if (!selectedDate || !selectedTimeSlot || !message.trim()) {
      toast({
        title: "Incomplete Information",
        description: "Please select a date, time slot, and enter a message",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Message Sent!",
      description: `Your message to ${selectedAppointment?.doctorName} has been sent successfully.`,
    });

    // Reset form
    setIsDialogOpen(false);
    setSelectedDate(undefined);
    setSelectedTimeSlot("");
    setMessage("");
    setSelectedService("");
  };

  const timeSlots = {
    morning: [
      "09:00 am - 10:00 am",
      "09:15 am - 10:15 am",
      "09:30 am - 10:30 am",
      "09:45 am - 10:45 am",
      "10:00 am - 11:00 am",
    ],
    lunch: [
      "12:00 pm - 01:00 pm",
      "12:15 pm - 01:15 pm",
      "12:30 pm - 01:30 pm",
    ],
    afternoon: [
      "02:00 pm - 03:00 pm",
      "02:15 pm - 03:15 pm",
      "02:30 pm - 03:30 pm",
      "04:00 pm - 05:30 pm",
      "04:45 pm - 05:45 pm",
    ],
    evening: [
      "05:00 pm - 06:00 pm",
      "05:15 pm - 06:15 pm",
      "05:30 pm - 06:30 pm",
      "05:45 pm - 06:45 pm",
    ],
  };

  const handleCall = (doctorName: string) => {
    toast({
      title: "Calling Doctor",
      description: `Connecting call to ${doctorName}...`,
    });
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
        <div className="mb-6">
          <h2 className="text-3xl font-bold mb-2">Appointments</h2>
          <p className="text-muted-foreground">Manage your upcoming and past appointments</p>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search appointment"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-card shadow-soft border-0"
            />
          </div>
          <Button variant="outline" size="icon" className="h-12 w-12 shadow-soft">
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>

        {/* Appointments List */}
        <div className="space-y-4">
          {filteredAppointments.map((appointment) => (
            <Card
              key={appointment.id}
              className="shadow-soft border-0 hover-lift cursor-pointer overflow-hidden"
            >
              <CardContent className="p-6">
                {/* Status Badge */}
                <div className="mb-4">
                  <Badge className={`${getStatusColor(appointment.status)} font-medium px-3 py-1`}>
                    {getStatusText(appointment.status)}
                  </Badge>
                </div>

                {/* Doctor Info */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-card flex items-center justify-center flex-shrink-0">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-card-foreground mb-1">
                        {appointment.doctorName}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {appointment.specialty}
                      </p>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{appointment.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{appointment.time}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <Badge
                          variant="outline"
                          className={`${
                            appointment.visitType === "video"
                              ? "text-accent border-accent/30"
                              : "text-primary border-primary/30"
                          }`}
                        >
                          {appointment.visitType === "video" ? (
                            <>
                              <Video className="w-3 h-3 mr-1" />
                              Video visit
                            </>
                          ) : (
                            <>
                              <User className="w-3 h-3 mr-1" />
                              In-person
                            </>
                          )}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-4">
                  <Button
                    variant="outline"
                    className="flex-1 h-11 shadow-soft"
                    onClick={() => handleMessage(appointment)}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button
                    variant="default"
                    className="flex-1 h-11 shadow-soft"
                    onClick={() => handleCall(appointment.doctorName)}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call doctor
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredAppointments.length === 0 && (
          <Card className="shadow-soft border-0 mt-8">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-card flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">No appointments found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or book a new appointment
              </p>
              <Button variant="hero" onClick={() => navigate("/")}>
                <Calendar className="w-4 h-4 mr-2" />
                Book New Appointment
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Get Started Now Button */}
        <div className="mt-12 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 border border-primary/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-foreground">Ready to get started?</h3>
              <p className="text-muted-foreground">Sign in to your student account to manage your appointments</p>
            </div>
            <Button
              variant="hero"
              size="lg"
              onClick={() => navigate("/login")}
              className="px-8 h-12 whitespace-nowrap"
            >
              Get Started Now
            </Button>
          </div>
        </div>

        {/* Book New Appointment FAB */}
        <div className="fixed bottom-8 right-8">
          <Button
            variant="hero"
            size="lg"
            className="rounded-full shadow-large h-14 px-6"
            onClick={() => {
              toast({
                title: "Book Appointment",
                description: "Opening appointment booking form...",
              });
            }}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Book New
          </Button>
        </div>
      </div>

      {/* Message & Book Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Book Appointment</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Service Selection */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Location</label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="downtown">Downtown branch</SelectItem>
                    <SelectItem value="uptown">Uptown branch</SelectItem>
                    <SelectItem value="suburbs">Suburbs branch</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Provider</label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={selectedAppointment?.doctorName || "Select provider"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sarah">Dr. Sarah Johnson</SelectItem>
                    <SelectItem value="alan">Dr. Alan Smith</SelectItem>
                    <SelectItem value="emily">Dr. Emily Chen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Service</label>
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="consultation">General Consultation</SelectItem>
                  <SelectItem value="checkup">Health Checkup</SelectItem>
                  <SelectItem value="followup">Follow-up Visit</SelectItem>
                  <SelectItem value="emergency">Emergency Care</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Calendar */}
            <div>
              <label className="text-sm font-medium mb-3 block">Select Date</label>
              <div className="flex justify-center">
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-lg border shadow-soft pointer-events-auto"
                  disabled={(date) => date < new Date()}
                />
              </div>
              {selectedDate && (
                <p className="text-center mt-3 text-sm font-medium flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {format(selectedDate, "EEEE, MMMM dd, yyyy")}
                </p>
              )}
            </div>

            {/* Time Slots */}
            {selectedDate && (
              <div className="space-y-4">
                <label className="text-sm font-medium block">Select Time Slot</label>
                
                {/* Morning */}
                <div>
                  <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                    <Sunrise className="w-5 h-5" />
                    <span className="font-medium">Morning</span>
                    <span className="text-sm">(9 am - 11 am)</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {timeSlots.morning.map((slot) => (
                      <Button
                        key={slot}
                        variant={selectedTimeSlot === slot ? "default" : "outline"}
                        className="h-auto py-2 text-sm"
                        onClick={() => setSelectedTimeSlot(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Lunch */}
                <div>
                  <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                    <Sun className="w-5 h-5" />
                    <span className="font-medium">Lunch time</span>
                    <span className="text-sm">(11 am - 2 pm)</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {timeSlots.lunch.map((slot) => (
                      <Button
                        key={slot}
                        variant={selectedTimeSlot === slot ? "default" : "outline"}
                        className="h-auto py-2 text-sm"
                        onClick={() => setSelectedTimeSlot(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Afternoon */}
                <div>
                  <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                    <Sunset className="w-5 h-5" />
                    <span className="font-medium">Afternoon</span>
                    <span className="text-sm">(2 pm - 5 pm)</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {timeSlots.afternoon.map((slot) => (
                      <Button
                        key={slot}
                        variant={selectedTimeSlot === slot ? "default" : "outline"}
                        className="h-auto py-2 text-sm"
                        onClick={() => setSelectedTimeSlot(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Evening */}
                <div>
                  <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                    <Moon className="w-5 h-5" />
                    <span className="font-medium">Evening</span>
                    <span className="text-sm">(5 pm - 7 pm)</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                    {timeSlots.evening.map((slot) => (
                      <Button
                        key={slot}
                        variant={selectedTimeSlot === slot ? "default" : "outline"}
                        className="h-auto py-2 text-sm"
                        onClick={() => setSelectedTimeSlot(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Message Box */}
            <div>
              <label className="text-sm font-medium mb-2 block">Add a message (optional)</label>
              <Textarea
                placeholder="Type your message to the doctor here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[120px] resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setIsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="hero"
                className="flex-1"
                onClick={handleSendMessage}
              >
                <Send className="w-4 h-4 mr-2" />
                Book & Send Message
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Appointments;
