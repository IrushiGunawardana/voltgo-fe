import { Navigate } from "react-router-dom";
import { useAuthStore, type Role } from "@/store/auth";

export default function RequireRole({
  allow,
  children,
}: {
  allow: Role[];
  children: React.ReactNode;
}) {
  const { isHydrated, hasRole } = useAuthStore();
  if (!isHydrated) return null;
  return hasRole(...allow) ? <>{children}</> : <Navigate to="/403" replace />;
}
