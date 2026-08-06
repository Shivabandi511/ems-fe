import { Bell } from "lucide-react";

const Header = () => {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Employee Management System
        </h1>

        <p className="text-sm text-slate-500">
          Welcome back, Shiva
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">
        {/* Notification */}
        <button className="relative rounded-full p-2 transition hover:bg-slate-100">
          <Bell size={22} />

          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
            S
          </div>

          <div className="hidden sm:block">
            <h4 className="font-semibold text-slate-800">
              Shiva
            </h4>

            <p className="text-sm text-slate-500">
              Manager
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;