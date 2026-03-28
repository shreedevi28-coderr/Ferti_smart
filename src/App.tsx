import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FertiSmartProvider } from "@/context/FertiSmartContext";
import LanguageSelect from "./pages/LanguageSelect";
import InputForm from "./pages/InputForm";
import Scores from "./pages/Scores";
import Suggestions from "./pages/Suggestions";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <FertiSmartProvider>
          <Routes>
            <Route path="/" element={<LanguageSelect />} />
            <Route path="/input" element={<InputForm />} />
            <Route path="/scores" element={<Scores />} />
            <Route path="/suggestions" element={<Suggestions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </FertiSmartProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
