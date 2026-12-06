
import {
  LayoutDashboard,
  Plane,
  Building2,
  MapPin,
  Users,
  Ticket,
  CalendarCheck,
  ChevronRight,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Flights", path: "/flights", icon: Plane },
  { name: "Airlines", path: "/airlines", icon: Building2 },
  { name: "Airports", path: "/airports", icon: MapPin },
  { name: "Aircrafts", path: "/aircrafts", icon: Plane },
  { name: "Users", path: "/users", icon: Users },
  { name: "Bookings", path: "/bookings", icon: CalendarCheck },
  { name: "Tickets", path: "/tickets", icon: Ticket },
];

interface SidebarContentProps {
  onClose: () => void;
}

function SidebarContent({ onClose }: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-20 shrink-0 items-center justify-between border-b border-gray-700 px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[#2c94e9] p-2">
            <Plane size={24} />
          </div>

          <div>
            <h1 className="text-lg font-bold">Airline Booking</h1>
            <p className="text-xs text-gray-400">Administration</p>
          </div>
        </div>

        {/* Nút đóng trên điện thoại */}
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-800 hover:text-white lg:hidden"
          aria-label="Đóng menu"
        >
          <X size={22} />
        </button>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-3 transition ${
                    isActive
                      ? "bg-[#2c94e9] text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon size={19} />

                      <span className="text-sm font-medium">
                        {item.name}
                      </span>
                    </div>

                    {isActive && <ChevronRight size={17} />}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-gray-700 p-5">
        <p className="text-sm font-medium">Airline Booking System</p>
        <p className="mt-1 text-xs text-gray-500">Admin Panel</p>
      </div>
    </div>
  );
}

function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  return (
    <>
      {/* Sidebar trên máy tính */}
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col bg-[#111827] text-white lg:flex">
        <SidebarContent onClose={onClose} />
      </aside>

      {/* Lớp nền tối trên điện thoại */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Sidebar trượt trên điện thoại */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] max-w-[85vw] flex-col bg-[#111827] text-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <SidebarContent onClose={onClose} />
      </aside>
    </>
  );
}

export default AdminSidebar;
