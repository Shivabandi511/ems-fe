const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      {/* Left */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          Employee Management System
        </h1>

        <p className="text-sm text-slate-500">
          Manage employees and organization details
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
          S
        </div>

        <div className="hidden sm:block">
          <h4 className="font-semibold text-slate-800">
            Shiva
          </h4>
        </div>
      </div>
    </header>
  );
};

export default Header;