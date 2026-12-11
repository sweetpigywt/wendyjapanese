import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Payments from "./pages/Payments.tsx";
import Buy from "./pages/Buy.tsx";
import Booking from "./pages/Booking.tsx";
import Courses from "./pages/Courses.tsx";
import Auth from "./pages/Auth.tsx";
import OAuthConsent from "./pages/OAuthConsent.tsx";
import { I18nProvider } from "./i18n/i18n";
import { BackToTop } from "@/components/BackToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/zh" element={<Index />} />
            <Route path="/en" element={<Index />} />
            <Route path="/ja" element={<Index />} />
            <Route path="/fr" element={<Index />} />
            <Route path="/wendyjapanese" element={<Index />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/buy" element={<Buy />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <BackToTop />
        </BrowserRouter>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
