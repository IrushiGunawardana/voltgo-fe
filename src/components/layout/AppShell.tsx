import { useState, useEffect } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BatteryCharging,
  CalendarClock,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useAuthStore } from "@/store/auth";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/owners", label: "EV Owners", icon: Users },
  { to: "/stations", label: "Stations", icon: BatteryCharging },
  { to: "/bookings", label: "Bookings", icon: CalendarClock },
  { to: "/audit", label: "Audit", icon: ShieldCheck },
];

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { logout, user } = useAuthStore();

  useEffect(() => {
    const checkIsMobile = () => {
      const isMobileView = window.innerWidth < 1024;
      setIsMobile(isMobileView);
      // On desktop, sidebar should start open, on mobile start closed
      if (!isMobileView) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  useEffect(() => {
    if (isMobile && sidebarOpen) {
      setSidebarOpen(false);
    }
  }, [location.pathname, isMobile, sidebarOpen]);

  // Helper functions for cleaner conditional classes
  const getSidebarTransformClass = () => {
    if (sidebarOpen) return "translate-x-0";
    if (isMobile) return "-translate-x-full";
    return "-translate-x-full lg:translate-x-0";
  };

  const getSidebarWidthClass = () => {
    if (isMobile) return "w-64";
    if (sidebarOpen) return "w-64";
    return "w-0 lg:w-16 overflow-hidden";
  };

  const initials = (user?.name ?? user?.id ?? "EV")
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const primaryRole = user?.roles?.join(" • ") ?? "No role assigned";

  const handleLogout = () => {
    logout();
    toast({ title: "Signed out", description: "You have been logged out." });
    navigate("/login", { replace: true });
  };

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && isMobile && (
        <button
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar - Full Height */}
      <aside
        className={`
          ${
            isMobile ? "fixed" : "relative"
          } top-0 left-0 z-40 h-full bg-white border-r border-border shadow-soft
          transform transition-all duration-300 ease-in-out flex-shrink-0
          ${getSidebarTransformClass()}
          ${getSidebarWidthClass()}
        `}
      >
        <div className="h-full flex flex-col">
          {/* Sidebar header - always present */}
          <div className="p-4 border-b border-border bg-secondary/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-xl bg-gradient-brand flex items-center justify-center">
                  <BatteryCharging size={16} className="text-white" />
                </div>
                {(sidebarOpen || isMobile) && (
                  <div>
                    <div className="font-bold text-sm bg-gradient-electric bg-clip-text text-transparent">
                      EV Charge
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Admin Portal
                    </div>
                  </div>
                )}
              </div>
              {isMobile && (
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 hover:bg-secondary rounded-xl transition-all duration-200"
                  aria-label="Close sidebar"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.to;
              const Icon = item.icon;
              const showLabel = sidebarOpen || isMobile;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`
                    group flex items-center rounded-xl transition-all duration-200 touch-manipulation relative
                    ${
                      showLabel
                        ? "gap-3 px-3 py-3"
                        : "justify-center p-3 mx-auto w-12"
                    }
                    ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-foreground hover:bg-secondary hover:shadow-sm"
                    }
                  `}
                  title={!showLabel ? item.label : undefined}
                >
                  <Icon
                    size={20}
                    className={`
                    ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    }
                    transition-all duration-200 shrink-0
                    ${!showLabel ? "mx-auto" : ""}
                  `}
                  />
                  {showLabel && (
                    <span className="font-medium text-sm truncate">
                      {item.label}
                    </span>
                  )}

                  {/* Active indicator for collapsed state */}
                  {!showLabel && isActive && (
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-primary-foreground rounded-l-full" />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Header */}
        <header className="flex-shrink-0 bg-white/95 backdrop-blur-sm border-b border-border shadow-soft">
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Mobile menu button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2.5 hover:bg-secondary rounded-xl transition-all duration-200 lg:hidden touch-manipulation"
                aria-label="Toggle menu"
              >
                <Menu size={20} />
              </button>

              {/* Desktop sidebar toggle */}
              {!isMobile && (
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-2.5 hover:bg-secondary rounded-xl transition-all duration-200 touch-manipulation"
                  aria-label="Toggle sidebar"
                >
                  <Menu size={18} />
                </button>
              )}

              {/* Logo and branding - only show when sidebar is collapsed or on mobile */}
              {(!sidebarOpen || isMobile) && (
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-gradient-brand shadow-glow flex items-center justify-center">
                    <BatteryCharging size={20} className="text-white" />
                  </div>
                  <div className="hidden xs:block">
                    <div className="font-bold text-lg bg-gradient-electric bg-clip-text text-transparent">
                      EV Charge
                    </div>
                    <div className="text-xs text-muted-foreground hidden sm:block">
                      Admin Portal
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="px-3 py-1.5 bg-accent/10 text-accent text-xs font-medium rounded-full hidden sm:block">
                v1.0.0
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="relative inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-full"
                    aria-label="Open user menu"
                  >
                    <Avatar className="h-9 w-9 border border-border">
                      <AvatarFallback className="bg-gradient-electric text-white text-xs font-semibold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-semibold leading-tight">
                        {user?.name ?? user?.id ?? "EV Charge User"}
                      </span>
                      <span className="text-xs text-muted-foreground leading-tight">
                        {primaryRole}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={() => handleLogout()}
                    className="text-destructive focus:text-destructive"
                  >
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
