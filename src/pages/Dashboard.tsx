import {
  Users,
  BatteryCharging,
  CalendarClock,
  UserX,
  Plus,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

const kpiData = [
  {
    title: "Pending Reservations",
    value: "23",
    change: "+12%",
    icon: Clock,
    color: "saffron",
    bgColor: "bg-brand-saffron/10",
  },
  {
    title: "Approved Bookings",
    value: "156",
    change: "+8%",
    icon: CheckCircle,
    color: "teal",
    bgColor: "bg-brand-teal/10",
  },
  {
    title: "Active Stations",
    value: "42",
    change: "0%",
    icon: BatteryCharging,
    color: "indigo",
    bgColor: "bg-brand-indigo/10",
  },
  {
    title: "Deactivated Accounts",
    value: "7",
    change: "-2%",
    icon: UserX,
    color: "coral",
    bgColor: "bg-brand-coral/10",
  },
];

const quickActions = [
  {
    title: "New Booking",
    description: "Create reservation for EV owner",
    icon: CalendarClock,
    href: "/bookings/new",
    gradient: "bg-gradient-electric",
  },
  {
    title: "Add Station",
    description: "Register new charging station",
    icon: BatteryCharging,
    href: "/stations/new",
    gradient: "bg-gradient-warm",
  },
  {
    title: "Register Owner",
    description: "Add new EV owner account",
    icon: Users,
    href: "/owners/new",
    gradient: "bg-gradient-brand",
  },
];

const todayBookings = [
  {
    time: "09:00",
    owner: "Sarah Chen",
    station: "Station A-1",
    status: "active",
  },
  {
    time: "10:30",
    owner: "Mike Johnson",
    station: "Station B-2",
    status: "pending",
  },
  {
    time: "14:00",
    owner: "Lisa Wang",
    station: "Station C-1",
    status: "approved",
  },
  {
    time: "16:30",
    owner: "David Kim",
    station: "Station A-3",
    status: "approved",
  },
];

const recentActivity = [
  { action: "Station B-2 activated", time: "2 min ago", type: "success" },
  { action: "Booking #1234 cancelled", time: "15 min ago", type: "warning" },
  { action: "New owner registered", time: "1 hour ago", type: "info" },
  {
    action: "Station maintenance completed",
    time: "2 hours ago",
    type: "success",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            EV Charging Management Overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs sm:text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.title}
              className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-3 sm:p-6 hover:shadow-glow transition-smooth"
            >
              <div className="flex items-center justify-between mb-2 sm:mb-4">
                <div
                  className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${kpi.bgColor}`}
                >
                  <Icon
                    size={18}
                    className={`sm:w-6 sm:h-6 text-brand-${kpi.color}`}
                  />
                </div>
                <div
                  className={`text-xs sm:text-sm font-medium ${
                    kpi.change.includes("+")
                      ? "text-brand-teal"
                      : kpi.change.includes("-")
                      ? "text-brand-coral"
                      : "text-brand-steel"
                  }`}
                >
                  {kpi.change}
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
                {kpi.value}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-tight">
                {kpi.title}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
        {/* Quick Actions */}
        <div className="xl:col-span-1">
          <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">
            Quick Actions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.title}
                  className="w-full bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-5 hover:shadow-glow transition-smooth group text-left touch-manipulation"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className={`p-2.5 sm:p-3 rounded-lg sm:rounded-xl ${action.gradient} shadow-soft shrink-0`}
                    >
                      <Icon size={18} className="sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-smooth text-sm sm:text-base truncate">
                        {action.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-tight">
                        {action.description}
                      </p>
                    </div>
                    <Plus
                      size={14}
                      className="sm:w-4 sm:h-4 text-muted-foreground group-hover:text-primary transition-smooth shrink-0"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Today's Timeline & Recent Activity */}
        <div className="xl:col-span-2 space-y-6 sm:space-y-8">
          {/* Today's Timeline */}
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">
              Today's Schedule
            </h2>
            <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                {todayBookings.map((booking, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 sm:gap-4 p-2 sm:p-3 rounded-lg sm:rounded-xl hover:bg-secondary transition-smooth"
                  >
                    <div className="text-xs sm:text-sm font-mono font-medium text-brand-steel w-12 sm:w-16 shrink-0">
                      {booking.time}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground text-sm sm:text-base truncate">
                        {booking.owner}
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground truncate">
                        {booking.station}
                      </div>
                    </div>
                    <div
                      className={`
                      px-2 sm:px-3 py-1 text-xs font-medium rounded-full shrink-0
                      ${
                        booking.status === "active"
                          ? "bg-brand-teal/15 text-brand-teal"
                          : ""
                      }
                      ${
                        booking.status === "pending"
                          ? "bg-brand-saffron/15 text-brand-saffron"
                          : ""
                      }
                      ${
                        booking.status === "approved"
                          ? "bg-brand-indigo/15 text-brand-indigo"
                          : ""
                      }
                    `}
                    >
                      {booking.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          {/* <div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">Recent Activity</h2>
            <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 sm:gap-4 p-2 sm:p-3 rounded-lg sm:rounded-xl hover:bg-secondary transition-smooth">
                    <div className={`
                      w-2 h-2 rounded-full shrink-0
                      ${activity.type === 'success' ? 'bg-brand-teal' : ''}
                      ${activity.type === 'warning' ? 'bg-brand-saffron' : ''}
                      ${activity.type === 'info' ? 'bg-brand-indigo' : ''}
                    `} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs sm:text-sm font-medium text-foreground">{activity.action}</div>
                    </div>
                    <div className="text-xs text-muted-foreground shrink-0">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
