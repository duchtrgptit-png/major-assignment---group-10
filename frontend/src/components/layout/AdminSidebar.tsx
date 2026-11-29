
import {
  LayoutDashboard,
  Plane,
  Building2,
  MapPin,
  Users,
  Ticket,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Flights", icon: Plane, active: true },
  { name: "Airlines", icon: Building2 },
  { name: "Airports", icon: MapPin },
  { name: "Aircrafts", icon: Plane },
  { name: "Users", icon: Users },
  { name: "Bookings", icon: CalendarCheck },
  { name: "Tickets", icon: Ticket },
];

function AdminSidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#111827] text-white">

      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-gray-700 px-6">
        <div className="rounded-lg bg-[#2c94e9] p-2">
          <Plane size={24} />
        </div>

        <div>
          <h1 className="text-lg font-bold">Airline Booking</h1>
          <p className="text-xs text-gray-400">Administration</p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-3 transition ${
                  item.active
                    ? "bg-[#2c94e9] text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={19} />
                  <span className="text-sm font-medium">
                    {item.name}
                  </span>
                </div>

                {item.active && <ChevronRight size={17} />}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-700 p-5">
        <p className="text-sm font-medium">Airline Booking System</p>
        <p className="mt-1 text-xs text-gray-500">
          Admin Panel
        </p>
      </div>
    </aside>
  );
}

export default AdminSidebar;
