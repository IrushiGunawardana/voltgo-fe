import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal,
  Edit,
  UserX,
  Phone,
  Mail,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Mock data
const ownersData = [
  {
    id: "1",
    nic: "199012345678",
    name: "Sarah Chen",
    phone: "+94 77 123 4567",
    email: "sarah.chen@email.com",
    status: "active",
    created: "2024-01-15",
    totalBookings: 23
  },
  {
    id: "2", 
    nic: "198567891234",
    name: "Mike Johnson",
    phone: "+94 71 987 6543",
    email: "mike.johnson@email.com",
    status: "active",
    created: "2024-02-20",
    totalBookings: 15
  },
  {
    id: "3",
    nic: "199234567890",
    name: "Lisa Wang",
    phone: "+94 76 555 0123",
    email: "lisa.wang@email.com",
    status: "inactive",
    created: "2024-01-08",
    totalBookings: 8
  },
  {
    id: "4",
    nic: "198876543210",
    name: "David Kim",
    phone: "+94 75 444 9876",
    email: "david.kim@email.com",
    status: "active", 
    created: "2024-03-01",
    totalBookings: 31
  }
];

export default function Owners() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [owners, setOwners] = useState(ownersData);

  const filteredOwners = owners.filter(owner => {
    const matchesSearch = 
      owner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      owner.nic.includes(searchQuery) ||
      owner.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || owner.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">EV Owners</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">Manage registered electric vehicle owners</p>
        </div>
        <Button className="bg-gradient-electric text-white shadow-soft hover:shadow-glow rounded-xl touch-manipulation">
          <Plus size={18} className="mr-2" />
          Add Owner
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by NIC, name, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 sm:h-11 rounded-xl border-border text-sm sm:text-base"
            />
          </div>
          
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 sm:px-4 py-2 border border-border rounded-xl bg-background h-10 sm:h-11 min-w-[120px] sm:min-w-[140px] text-sm sm:text-base"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <Button variant="outline" size="sm" className="h-10 sm:h-11 px-3 sm:px-4 rounded-xl touch-manipulation">
            <Filter size={16} className="mr-1 sm:mr-2" />
            <span className="hidden sm:inline">More </span>Filters
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-brand-teal/10 rounded-lg sm:rounded-xl">
              <Calendar size={18} className="sm:w-5 sm:h-5 text-brand-teal" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {owners.filter(o => o.status === 'active').length}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">Active Owners</div>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-brand-saffron/10 rounded-lg sm:rounded-xl">
              <UserX size={18} className="sm:w-5 sm:h-5 text-brand-saffron" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {owners.filter(o => o.status === 'inactive').length}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">Inactive Owners</div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl sm:rounded-2xl shadow-soft p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-brand-indigo/10 rounded-lg sm:rounded-xl">
              <Calendar size={18} className="sm:w-5 sm:h-5 text-brand-indigo" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {owners.reduce((sum, o) => sum + o.totalBookings, 0)}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">Total Bookings</div>
            </div>
          </div>
        </div>
      </div>

      {/* Owners Table - Desktop */}
      <div className="hidden lg:block bg-card rounded-2xl shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/30">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Owner Details</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Contact</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Bookings</th>
                <th className="text-left py-4 px-6 font-semibold text-foreground">Joined</th>
                <th className="text-right py-4 px-6 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOwners.map((owner, index) => (
                <tr 
                  key={owner.id} 
                  className={`
                    border-t border-border hover:bg-secondary/20 transition-smooth
                    ${index % 2 === 0 ? 'bg-background/50' : 'bg-card'}
                  `}
                >
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-semibold text-foreground">{owner.name}</div>
                      <div className="text-sm text-muted-foreground">NIC: {owner.nic}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone size={14} className="text-muted-foreground" />
                        <span className="text-foreground">{owner.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail size={14} className="text-muted-foreground" />
                        <span className="text-foreground">{owner.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`
                      px-3 py-1 text-xs font-medium rounded-full
                      ${owner.status === 'active' 
                        ? 'bg-brand-teal/15 text-brand-teal' 
                        : 'bg-brand-coral/15 text-brand-coral'
                      }
                    `}>
                      {owner.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-foreground font-medium">{owner.totalBookings}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm text-muted-foreground">
                      {new Date(owner.created).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="outline" size="sm" className="rounded-xl">
                        <Edit size={14} className="mr-1" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="rounded-xl text-brand-coral border-brand-coral/30 hover:bg-brand-coral/10"
                      >
                        <UserX size={14} className="mr-1" />
                        {owner.status === 'active' ? 'Deactivate' : 'Activate'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Owners Cards - Mobile */}
      <div className="lg:hidden space-y-4">
        {filteredOwners.map((owner) => (
          <div key={owner.id} className="bg-card rounded-xl shadow-soft p-4 border border-border hover:shadow-glow transition-smooth">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-base">{owner.name}</h3>
                <p className="text-sm text-muted-foreground">NIC: {owner.nic}</p>
              </div>
              <span className={`
                px-2 py-1 text-xs font-medium rounded-full shrink-0
                ${owner.status === 'active' 
                  ? 'bg-brand-teal/15 text-brand-teal' 
                  : 'bg-brand-coral/15 text-brand-coral'
                }
              `}>
                {owner.status}
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone size={14} className="text-muted-foreground shrink-0" />
                <span className="text-foreground">{owner.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail size={14} className="text-muted-foreground shrink-0" />
                <span className="text-foreground truncate">{owner.email}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4 text-sm">
              <div>
                <span className="text-muted-foreground">Bookings: </span>
                <span className="font-medium text-foreground">{owner.totalBookings}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Joined: </span>
                <span className="font-medium text-foreground">{new Date(owner.created).toLocaleDateString()}</span>
              </div>
            </div>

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
                <UserX size={14} className="mr-1" />
                {owner.status === 'active' ? 'Deactivate' : 'Activate'}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredOwners.length === 0 && (
        <div className="bg-card rounded-2xl shadow-soft p-12 text-center">
          <div className="mx-auto w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-4">
            <Search size={24} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No owners found</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery ? "Try adjusting your search terms" : "Get started by adding your first EV owner"}
          </p>
          <Button className="bg-gradient-electric text-white shadow-soft">
            <Plus size={18} className="mr-2" />
            Add First Owner
          </Button>
        </div>
      )}
    </div>
  );
}