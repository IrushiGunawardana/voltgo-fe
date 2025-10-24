import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  Calendar,
  Clock,
  User,
  MapPin,
  QrCode,
  Edit,
  X,
  AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Mock data
const bookingsData = [
  {
    id: "BK001",
    ownerNic: "199012345678",
    ownerName: "Sarah Chen",
    stationName: "Station Alpha-1",
    startTime: "2024-03-15T09:00:00",
    endTime: "2024-03-15T10:30:00",
    status: "approved",
    qrCode: "QR001",
    createdAt: "2024-03-10T14:30:00"
  },
  {
    id: "BK002", 
    ownerNic: "198567891234",
    ownerName: "Mike Johnson",
    stationName: "Station Beta-2",
    startTime: "2024-03-15T14:00:00", 
    endTime: "2024-03-15T16:00:00",
    status: "pending",
    qrCode: "QR002",
    createdAt: "2024-03-12T10:15:00"
  },
  {
    id: "BK003",
    ownerNic: "199234567890",
    ownerName: "Lisa Wang", 
    stationName: "Station Gamma-3",
    startTime: "2024-03-14T11:00:00",
    endTime: "2024-03-14T12:30:00",
    status: "cancelled",
    qrCode: "QR003",
    createdAt: "2024-03-08T16:45:00"
  },
  {
    id: "BK004",
    ownerNic: "198876543210",
    ownerName: "David Kim",
    stationName: "Station Delta-4", 
    startTime: "2024-03-16T08:30:00",
    endTime: "2024-03-16T10:00:00",
    status: "approved",
    qrCode: "QR004",
    createdAt: "2024-03-13T09:20:00"
  }
];

export default function Bookings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [bookings, setBookings] = useState(bookingsData);

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.ownerNic.includes(searchQuery) ||
      booking.stationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-brand-teal/15 text-brand-teal';
      case 'pending': return 'bg-brand-saffron/15 text-brand-saffron';
      case 'cancelled': return 'bg-brand-coral/15 text-brand-coral';
      case 'active': return 'bg-brand-indigo/15 text-brand-indigo';
      default: return 'bg-brand-steel/15 text-brand-steel';
    }
  };

  const canEdit = (startTime: string) => {
    const start = new Date(startTime);
    const now = new Date();
    const hoursUntilStart = (start.getTime() - now.getTime()) / (1000 * 60 * 60);
    return hoursUntilStart >= 12;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Bookings</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">Manage charging station reservations</p>
        </div>
        <Button className="bg-gradient-electric text-white shadow-soft hover:shadow-glow rounded-xl touch-manipulation">
          <Plus size={18} className="mr-2" />
          New Booking
        </Button>
      </div>

      {/* Rules Banner */}
      <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6 border-l-4 border-brand-saffron">
        <div className="flex items-start gap-3">
          <AlertTriangle size={18} className="text-brand-saffron mt-0.5 shrink-0" />
          <div>
            <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Booking Rules</h3>
            <div className="text-xs sm:text-sm text-muted-foreground space-y-1">
              <div>• Reservations must be within the next <strong>7 days</strong></div>
              <div>• Updates or cancellations must be at least <strong>12 hours</strong> before start time</div>
              <div>• Maximum booking duration: <strong>4 hours per session</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-card rounded-2xl shadow-soft p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by booking ID, owner, or station..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 rounded-xl border-border"
            />
          </div>
          
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-border rounded-xl bg-background h-11 min-w-[140px]"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="active">Active</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <select 
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 border border-border rounded-xl bg-background h-11 min-w-[140px]"
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="tomorrow">Tomorrow</option>
            <option value="week">This Week</option>
          </select>

          <Button variant="outline" size="sm" className="h-11 px-4 rounded-xl">
            <Filter size={18} className="mr-2" />
            More Filters
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-3 sm:p-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 sm:p-3 bg-brand-saffron/10 rounded-lg sm:rounded-xl">
              <Clock size={16} className="sm:w-5 sm:h-5 text-brand-saffron" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {bookings.filter(b => b.status === 'pending').length}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">Pending</div>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-3 sm:p-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 sm:p-3 bg-brand-teal/10 rounded-lg sm:rounded-xl">
              <Calendar size={16} className="sm:w-5 sm:h-5 text-brand-teal" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {bookings.filter(b => b.status === 'approved').length}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">Approved</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-3 sm:p-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 sm:p-3 bg-brand-indigo/10 rounded-lg sm:rounded-xl">
              <User size={16} className="sm:w-5 sm:h-5 text-brand-indigo" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {bookings.filter(b => b.status === 'active').length}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">Active</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-3 sm:p-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 sm:p-3 bg-brand-coral/10 rounded-lg sm:rounded-xl">
              <X size={16} className="sm:w-5 sm:h-5 text-brand-coral" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {bookings.filter(b => b.status === 'cancelled').length}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">Cancelled</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings Table - Desktop */}
      <div className="hidden lg:block bg-card rounded-2xl shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/30">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Booking ID</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Owner</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Station</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Time Slot</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">QR</th>
                <th className="text-right py-4 px-6 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking, index) => (
                <tr 
                  key={booking.id} 
                  className={`
                    border-t border-border hover:bg-secondary/20 transition-smooth
                    ${index % 2 === 0 ? 'bg-background/50' : 'bg-card'}
                  `}
                >
                  <td className="py-4 px-6">
                    <div className="font-mono text-sm font-medium text-foreground">
                      {booking.id}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-semibold text-foreground">{booking.ownerName}</div>
                      <div className="text-sm text-muted-foreground">NIC: {booking.ownerNic}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-muted-foreground" />
                      <span className="text-foreground font-medium">{booking.stationName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-foreground">
                        {new Date(booking.startTime).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(booking.startTime).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })} - {new Date(booking.endTime).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <Button variant="outline" size="sm" className="rounded-xl">
                      <QrCode size={14} className="mr-1" />
                      {booking.qrCode}
                    </Button>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {canEdit(booking.startTime) && booking.status !== 'cancelled' && (
                        <Button variant="outline" size="sm" className="rounded-xl">
                          <Edit size={14} className="mr-1" />
                          Edit
                        </Button>
                      )}
                      
                      {canEdit(booking.startTime) && booking.status !== 'cancelled' && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="rounded-xl text-brand-coral border-brand-coral/30 hover:bg-brand-coral/10"
                        >
                          <X size={14} className="mr-1" />
                          Cancel
                        </Button>
                      )}

                      {!canEdit(booking.startTime) && booking.status !== 'cancelled' && (
                        <div className="text-xs text-muted-foreground">
                          Locked
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bookings Cards - Mobile */}
      <div className="lg:hidden space-y-4">
        {filteredBookings.map((booking) => (
          <div key={booking.id} className="bg-card rounded-xl shadow-soft p-4 border border-border hover:shadow-glow transition-smooth">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-mono text-sm font-medium text-foreground">{booking.id}</div>
                <div className="text-xs text-muted-foreground">
                  {new Date(booking.createdAt).toLocaleDateString()}
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(booking.status)}`}>
                {booking.status}
              </span>
            </div>
            
            <div className="space-y-3 mb-4">
              <div>
                <div className="font-semibold text-foreground text-sm">{booking.ownerName}</div>
                <div className="text-xs text-muted-foreground">NIC: {booking.ownerNic}</div>
              </div>
              
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-muted-foreground shrink-0" />
                <span className="text-foreground text-sm font-medium">{booking.stationName}</span>
              </div>
              
              <div>
                <div className="text-sm font-medium text-foreground mb-1">
                  {new Date(booking.startTime).toLocaleDateString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  {new Date(booking.startTime).toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })} - {new Date(booking.endTime).toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <Button variant="outline" size="sm" className="rounded-lg touch-manipulation">
                <QrCode size={14} className="mr-1" />
                {booking.qrCode}
              </Button>
              
              {!canEdit(booking.startTime) && booking.status !== 'cancelled' && (
                <div className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                  Locked (12h rule)
                </div>
              )}
            </div>

            {canEdit(booking.startTime) && booking.status !== 'cancelled' && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 rounded-xl touch-manipulation">
                  <Edit size={14} className="mr-1" />
                  Edit
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 rounded-xl text-brand-coral border-brand-coral/30 hover:bg-brand-coral/10 touch-manipulation"
                >
                  <X size={14} className="mr-1" />
                  Cancel
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredBookings.length === 0 && (
        <div className="bg-card rounded-2xl shadow-soft p-12 text-center">
          <div className="mx-auto w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-4">
            <Calendar size={24} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No bookings found</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery ? "Try adjusting your search terms or filters" : "Get started by creating your first booking"}
          </p>
          <Button className="bg-gradient-electric text-white shadow-soft">
            <Plus size={18} className="mr-2" />
            Create First Booking
          </Button>
        </div>
      )}
    </div>
  );
}