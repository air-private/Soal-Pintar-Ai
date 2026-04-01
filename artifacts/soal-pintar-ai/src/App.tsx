import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/login";
import DashboardPage from "@/pages/dashboard";
import IdentitasSoalPage from "@/pages/identitas-soal";
import TeknisSoalPage from "@/pages/teknis-soal";
import BankSoalPage from "@/pages/bank-soal";
import UjianOnlinePage from "@/pages/ujian-online";
import AnalisisPage from "@/pages/analisis";
import HasilSoalPage from "@/pages/hasil-soal";
import PengaturanPage from "@/pages/pengaturan";
import { useState } from "react";

const queryClient = new QueryClient();

function AppRoutes() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [, setLocation] = useLocation();

  const handleLogin = () => {
    setIsLoggedIn(true);
    setLocation("/dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLocation("/");
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Switch>
      <Route path="/" component={() => <DashboardPage onLogout={handleLogout} />} />
      <Route path="/dashboard" component={() => <DashboardPage onLogout={handleLogout} />} />
      <Route path="/identitas-soal" component={() => <IdentitasSoalPage onLogout={handleLogout} />} />
      <Route path="/teknis-soal" component={() => <TeknisSoalPage onLogout={handleLogout} />} />
      <Route path="/bank-soal" component={() => <BankSoalPage onLogout={handleLogout} />} />
      <Route path="/ujian-online" component={() => <UjianOnlinePage onLogout={handleLogout} />} />
      <Route path="/analisis" component={() => <AnalisisPage onLogout={handleLogout} />} />
      <Route path="/hasil-soal" component={() => <HasilSoalPage onLogout={handleLogout} />} />
      <Route path="/pengaturan" component={() => <PengaturanPage onLogout={handleLogout} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppRoutes />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
