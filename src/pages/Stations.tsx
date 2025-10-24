import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  BatteryCharging,
  MapPin,
  Settings,
  Power,
  Calendar,
  AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Mock data
const stationsData = [
  {
    id: "1",
    name: "Station Alpha-1",
    location: "Colombo City Center",
    type: "DC Fast",
    power: "150kW",
    totalSlots: 4,
    availableSlots: 2,
    status: "active",
    lastMaintenance: "2024-02-15",
    totalBookings: 156
  },
  {
    id: "2", 
    name: "Station Beta-2",
    location: "Kandy Shopping Mall",
    type: "AC Standard",
    power: "22kW",
    totalSlots: 6,
    availableSlots: 4,
    status: "active",
    lastMaintenance: "2024-02-10",
    totalBookings: 89
  },
  {
    id: "3",
    name: "Station Gamma-3",
    location: "Galle Highway Rest Stop",
    type: "DC Fast",
    power: "200kW", 
    totalSlots: 8,
    availableSlots: 0,
    status: "maintenance",
    lastMaintenance: "2024-02-20",
    totalBookings: 203
  },
  {
    id: "4",
    name: "Station Delta-4",
    location: "Negombo Airport",
    type: "AC Standard",
    power: "11kW",
    totalSlots: 3,
    availableSlots: 1,
    status: "active",
    lastMaintenance: "2024-01-28",
    totalBookings: 45
  }
];

export default function Stations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [stations, setStations] = useState(stationsData);

  const filteredStations = stations.filter(station => {
    const matchesSearch = 
      station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === "all" || station.type.toLowerCase().includes(typeFilter.toLowerCase());
    const matchesStatus = statusFilter === "all" || station.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-brand-teal/15 text-brand-teal';
      case 'maintenance': return 'bg-brand-saffron/15 text-brand-saffron';
      case 'inactive': return 'bg-brand-coral/15 text-brand-coral';
      default: return 'bg-brand-steel/15 text-brand-steel';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Charging Stations</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">Manage EV charging infrastructure</p>
        </div>
        <Button className="bg-gradient-electric text-white shadow-soft hover:shadow-glow rounded-xl touch-manipulation">
          <Plus size={18} className="mr-2" />
          Add Station
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="bg-card rounded-2xl shadow-soft p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 rounded-xl border-border"
            />
          </div>
          
          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-border rounded-xl bg-background h-11 min-w-[140px]"
          >
            <option value="all">All Types</option>
            <option value="ac">AC Standard</option>
            <option value="dc">DC Fast</option>
          </select>

          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-border rounded-xl bg-background h-11 min-w-[140px]"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="maintenance">Maintenance</option>
            <option value="inactive">Inactive</option>
          </select>

          <Button variant="outline" size="sm" className="h-11 px-4 rounded-xl">
            <Filter size={18} className="mr-2" />
            More Filters
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-teal/10 rounded-xl">
              <BatteryCharging size={20} className="text-brand-teal" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                {stations.filter(s => s.status === 'active').length}
              </div>
              <div className="text-sm text-muted-foreground">Active Stations</div>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-saffron/10 rounded-xl">
              <Settings size={20} className="text-brand-saffron" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                {stations.filter(s => s.status === 'maintenance').length}
              </div>
              <div className="text-sm text-muted-foreground">In Maintenance</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-indigo/10 rounded-xl">
              <Power size={20} className="text-brand-indigo" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                {stations.reduce((sum, s) => sum + s.availableSlots, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Available Slots</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-coral/10 rounded-xl">
              <AlertTriangle size={20} className="text-brand-coral" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                {stations.filter(s => s.status === 'inactive').length}
              </div>
              <div className="text-sm text-muted-foreground">Inactive</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {filteredStations.map((station) => (
          <div key={station.id} className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 hover:shadow-glow transition-smooth">
            {/* Station Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className={`
                  p-2 sm:p-3 rounded-lg sm:rounded-xl shrink-0
                  ${station.status === 'active' ? 'bg-brand-teal/10' : ''}
                  ${station.status === 'maintenance' ? 'bg-brand-saffron/10' : ''}
                  ${station.status === 'inactive' ? 'bg-brand-coral/10' : ''}
                `}>
                  <BatteryCharging size={20} className={`
                    sm:w-6 sm:h-6
                    ${station.status === 'active' ? 'text-brand-teal' : ''}
                    ${station.status === 'maintenance' ? 'text-brand-saffron' : ''}
                    ${station.status === 'inactive' ? 'text-brand-coral' : ''}
                  `} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground text-base sm:text-lg truncate">{station.name}</h3>
                  <div className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mt-1">
                    <MapPin size={12} className="sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span className="truncate">{station.location}</span>
                  </div>
                </div>
              </div>
              <span className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full shrink-0 ${getStatusColor(station.status)}`}>
                {station.status}
              </span>
            </div>

            {/* Station Details */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="bg-secondary/30 rounded-lg sm:rounded-xl p-2.5 sm:p-3">
                <div className="text-xs text-muted-foreground mb-1">Type & Power</div>
                <div className="font-semibold text-foreground text-sm sm:text-base">{station.type}</div>
                <div className="text-xs sm:text-sm text-brand-steel">{station.power}</div>
              </div>
              <div className="bg-secondary/30 rounded-lg sm:rounded-xl p-2.5 sm:p-3">
                <div className="text-xs text-muted-foreground mb-1">Capacity</div>
                <div className="font-semibold text-foreground text-sm sm:text-base">
                  {station.availableSlots}/{station.totalSlots}
                </div>
                <div className="text-xs sm:text-sm text-brand-steel">Available</div>
              </div>
            </div>

            {/* Utilization Bar */}
            <div className="mb-4 sm:mb-6">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>Utilization</span>
                <span>{Math.round(((station.totalSlots - station.availableSlots) / station.totalSlots) * 100)}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div 
                  className="bg-gradient-electric h-2 rounded-full transition-smooth"
                  style={{ width: `${((station.totalSlots - station.availableSlots) / station.totalSlots) * 100}%` }}
                />
              </div>
            </div>

            {/* Station Stats */}
            <div className="flex items-center justify-between text-xs sm:text-sm mb-4 sm:mb-6">
              <div>
                <div className="font-medium text-foreground">{station.totalBookings}</div>
                <div className="text-muted-foreground">Total Bookings</div>
              </div>
              <div className="text-right">
                <div className="font-medium text-foreground">
                  {new Date(station.lastMaintenance).toLocaleDateString()}
                </div>
                <div className="text-muted-foreground">Last Service</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 rounded-lg sm:rounded-xl text-xs sm:text-sm touch-manipulation">
                <Settings size={12} className="mr-1 sm:w-3.5 sm:h-3.5" />
                Manage
              </Button>
              <Button variant="outline" size="sm" className="flex-1 rounded-lg sm:rounded-xl text-xs sm:text-sm touch-manipulation">
                <Calendar size={12} className="mr-1 sm:w-3.5 sm:h-3.5" />
                Schedule
              </Button>
              {station.status === 'active' && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-lg sm:rounded-xl text-brand-coral border-brand-coral/30 hover:bg-brand-coral/10 touch-manipulation"
                >
                  <Power size={12} className="sm:w-3.5 sm:h-3.5" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredStations.length === 0 && (
        <div className="bg-card rounded-2xl shadow-soft p-12 text-center">
          <div className="mx-auto w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-4">
            <BatteryCharging size={24} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No stations found</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery ? "Try adjusting your search terms or filters" : "Get started by adding your first charging station"}
          </p>
          <Button className="bg-gradient-electric text-white shadow-soft">
            <Plus size={18} className="mr-2" />
            Add First Station
          </Button>
        </div>
      )}
    </div>
  );
}