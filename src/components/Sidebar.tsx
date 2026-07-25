import "./Sidebar.css";

interface SidebarProps {
  setPage: (page: string) => void;
  activePage: string;
}

const Sidebar = ({ setPage, activePage }: SidebarProps) => {
  return (
    <aside className="sidebar">

      <div className="menu-title">
        MAIN MENU
      </div>

      <button
        className={activePage === "dashboard" ? "active" : ""}
        onClick={() => setPage("dashboard")}
      >
        Dashboard
      </button>

      <button
        className={activePage === "employees" ? "active" : ""}
        onClick={() => setPage("employees")}
      >
        Employees
      </button>

      <button
        className={activePage === "departments" ? "active" : ""}
        onClick={() => setPage("departments")}
      >
       Departments
      </button>

      <button
        className={activePage === "reports" ? "active" : ""}
        onClick={() => setPage("reports")}
      >
       Reports
      </button>

    </aside>
  );
};

export default Sidebar;