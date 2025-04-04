
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/theme/ThemeProvider";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Terceirizacao from "./pages/Terceirizacao";
import CompanyDetail from "./pages/CompanyDetail";
import Revendedores from "./pages/Revendedores";
import Contato from "./pages/Contato";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import OrderDetail from "./pages/OrderDetail";
import AgoraSouPage from "./pages/AgoraSouPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="grupo-caldeira-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Index />} />
            <Route path="/terceirizacao" element={<Terceirizacao />} />
            <Route path="/empresas/:companySlug" element={<CompanyDetail />} />
            <Route path="/revendedores" element={<Revendedores />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/agora-sou" element={<AgoraSouPage />} />
            
            {/* Authentication */}
            <Route path="/login" element={<Login />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            
            {/* User Dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/pedido/:orderId" element={<OrderDetail />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
            
            {/* Admin Dashboard */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/dashboard/*" element={<AdminDashboard />} />
            
            {/* Catch-all Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
