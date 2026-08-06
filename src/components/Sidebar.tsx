import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Wallet,
  Bell,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  const menus = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/",
    },
    {
      title: "Employees",
      icon: Users,
      path: "/employees",
    },
    {
      title: "Leave Management",
      icon: CalendarDays,
      path: "/leave-management",
    },
    {
      title: "Payroll",
      icon: Wallet,
      path: "/payroll",
    },
    {
      title: "Notifications",
      icon: Bell,
      path: "/notifications",
    },
  ];

  return (
    <>
      {/* Mobile Header */}

      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b bg-white px-4 shadow lg:hidden">
        <button onClick={() => setOpen(true)}>
          <Menu size={28} />
        </button>

        <div>
          <h2 className="text-xl font-bold">EMS</h2>
          <p className="text-xs text-gray-500">
            Employee Management
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
          S
        </div>
      </header>

      {/* Overlay */}

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 bg-slate-900 text-white transition-transform duration-300

        ${open ? "translate-x-0" : "-translate-x-full"}

        lg:translate-x-0`}
      >
        {/* Header */}

        <div className="flex items-start justify-between border-b border-slate-700 p-6">

          <div>

            <h1 className="text-4xl font-bold">
              EMS
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Employee Management
            </p>

          </div>

          <button
            onClick={() => setOpen(false)}
            className="rounded-full bg-slate-800 p-2 lg:hidden"
          >
            <X size={22} />
          </button>

        </div>

        {/* Menu */}

        <nav className="mt-8 space-y-2 px-4">

          {menus.map((menu) => {

            const Icon = menu.icon;

            return (

              <NavLink
                key={menu.path}
                to={menu.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-xl px-5 py-4 transition

                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "hover:bg-slate-800 text-slate-300"
                  }`
                }
              >
                <Icon size={20} />

                {menu.title}
              </NavLink>

            );
          })}

        </nav>

        {/* Footer */}

        <div className="absolute bottom-0 w-full border-t border-slate-700 p-5 text-center text-xs text-slate-400">
          © 2026 EMS
        </div>

      </aside>
    </>
  );
};

export default Sidebar;