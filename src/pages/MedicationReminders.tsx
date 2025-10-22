import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Heart,
  Pill,
  Plus,
  Check,
  FileText,
} from "lucide-react";
import { format } from "date-fns";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  pillsPerDose: number;
  color: string;
  time: string;
  status: "pending" | "taken";
}

const MedicationReminders = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);

  const [medications, setMedications] = useState<Medication[]>([
    {
      id: "1",
      name: "Detoxil",
      dosage: "20mg",
      pillsPerDose: 2,
      color: "#3B82F6",
      time: "08:00 AM",
      status: "pending",
    },
    {
      id: "2",
      name: "Amoxyn",
      dosage: "100ml",
      pillsPerDose: 1,
      color: "#8B5CF6",
      time: "10:30 AM",
      status: "taken",
    },
    {
      id: "3",
      name: "Aspirin",
      dosage: "500mg",
      pillsPerDose: 1,
      color: "#10B981",
      time: "06:00 PM",
      status: "pending",
    },
  ]);

  const dates = Array.from({ length: 5 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + (i - 2));
    return date;
  });

  const handleMarkTaken = (id: string) => {
    setMedications(meds =>
      meds.map(med =>
        med.id === id ? { ...med, status: "taken" as const } : med
      )
    );
    toast({
      title: "Medication Logged",
      description: "Your medication has been marked as taken.",
    });
  };

  const handleMedicationClick = (med: Medication) => {
    setSelectedMedication(med);
    setIsDetailDialogOpen(true);
  };

  const handleExportPDF = () => {
    toast({
      title: "Exporting to PDF",
      description: "Your medication schedule is being exported...",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/")}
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

      <div className="container mx-auto px-4 py-8 max-w-md">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                Hey, Jacob <span className="wave">👋</span>
              </h2>
              <p className="text-muted-foreground text-sm">
                {format(new Date(), "EEEE, d MMMM")}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={handleExportPDF}
            >
              <FileText className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {dates.map((date, index) => {
              const isSelected =
                format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
              const isToday =
                format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");

              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={`flex-shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-xl transition-all ${
                    isSelected
                      ? "bg-gradient-hero text-white shadow-lg scale-105"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  <span className="text-xs font-medium opacity-70">
                    {format(date, "EEE")}
                  </span>
                  <span className="text-xl font-bold">{format(date, "d")}</span>
                  {isToday && !isSelected && (
                    <div className="w-1 h-1 rounded-full bg-primary mt-1" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              To take{" "}
              <span className="text-muted-foreground text-sm">
                (Edit All)
              </span>
            </h3>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  size="icon"
                  className="rounded-full bg-gradient-hero hover:opacity-90 shadow-lg"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Medication</DialogTitle>
                  <DialogDescription>
                    Add a new medication to your daily schedule
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="med-name">Medication Name</Label>
                    <Input id="med-name" placeholder="e.g., Aspirin" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dosage">Dosage</Label>
                    <Input id="dosage" placeholder="e.g., 500mg" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" type="time" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any special instructions..."
                      rows={3}
                    />
                  </div>
                  <Button className="w-full bg-gradient-hero">
                    Add Medication
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-3">
            {medications.map((med) => (
              <Card
                key={med.id}
                className="border-l-4 hover:shadow-md transition-shadow cursor-pointer"
                style={{ borderLeftColor: med.color }}
                onClick={() => handleMedicationClick(med)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${med.color}20` }}
                      >
                        <Pill
                          className="w-6 h-6"
                          style={{ color: med.color }}
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{med.name}</h4>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Pill className="w-3 h-3" />
                            {med.dosage}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {med.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {med.status === "taken" ? (
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-700"
                        >
                          <Check className="w-3 h-3 mr-1" />
                          Taken
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkTaken(med.id);
                          }}
                          className="h-8 text-xs"
                        >
                          Log Medication
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{selectedMedication?.name}</DialogTitle>
                <DialogDescription>Medication Details</DialogDescription>
              </DialogHeader>
              {selectedMedication && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${selectedMedication.color}20`,
                      }}
                    >
                      <Pill
                        className="w-8 h-8"
                        style={{ color: selectedMedication.color }}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">
                        {selectedMedication.name}
                      </h3>
                      <p className="text-muted-foreground">
                        {selectedMedication.dosage}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Dosage
                      </span>
                      <span className="font-medium">
                        {selectedMedication.dosage}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Pills per Dose
                      </span>
                      <span className="font-medium">
                        {selectedMedication.pillsPerDose}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Schedule
                      </span>
                      <span className="font-medium">
                        All Days - {selectedMedication.time}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-2">Schedule</h4>
                    <div className="flex gap-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                        (day) => (
                          <div
                            key={day}
                            className="flex-1 text-center py-2 rounded-lg bg-muted text-xs font-medium"
                          >
                            {day}
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-gradient-hero"
                    onClick={handleExportPDF}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Export to PDF
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default MedicationReminders;
