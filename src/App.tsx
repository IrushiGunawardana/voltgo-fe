import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import RequireAuth from "@/components/auth/RequireAuth";
import RequireRole from "@/components/auth/RequireRole";

import AppShell from "./components/layout/AppShell";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Owners from "./pages/Owners";
import Stations from "./pages/Stations";
import Bookings from "./pages/Bookings";
import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* everything below requires auth */}
          <Route element={<RequireAuth />}>
            <Route path="/" element={<AppShell />}>
              <Route index element={<Dashboard />} />
              <Route
                path="owners"
                element={
                  <RequireRole allow={["Backoffice"]}>
                    <Owners />
                  </RequireRole>
                }
              />
              <Route
                path="stations"
                element={
                  <RequireRole allow={["Backoffice", "StationOperator"]}>
                    <Stations />
                  </RequireRole>
                }
              />
              <Route
                path="bookings"
                element={
                  <RequireRole allow={["Backoffice", "StationOperator"]}>
                    <Bookings />
                  </RequireRole>
                }
              />
            </Route>
          </Route>

          <Route path="/403" element={<Forbidden />} />
          {/* keep this last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
