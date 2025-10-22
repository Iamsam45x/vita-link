import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Appointments from "./pages/Appointments";
import Login from "./pages/Login";
import NutritionalSupport from "./pages/NutritionalSupport";
import MentalHealth from "./pages/MentalHealth";
import MedicineDelivery from "./pages/MedicineDelivery";
import MedicationReminders from "./pages/MedicationReminders";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/login" element={<Login />} />
          <Route path="/nutritional-support" element={<NutritionalSupport />} />
          <Route path="/mental-health" element={<MentalHealth />} />
          <Route path="/medicine-delivery" element={<MedicineDelivery />} />
          <Route path="/medication-reminders" element={<MedicationReminders />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
