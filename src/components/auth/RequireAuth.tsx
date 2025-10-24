import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/auth";

export default function RequireAuth() {
  const { token, isHydrated } = useAuthStore();
  const loc = useLocation();
  if (!isHydrated) return null; // avoid flicker until Zustand rehydrates
  if (!token) return <Navigate to="/login" replace state={{ from: loc }} />;
  return <Outlet />;
}
