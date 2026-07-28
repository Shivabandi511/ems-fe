import "./Sidebar.css";

interface SidebarProps {
  setPage: (page: string) => void;
}

function Sidebar({ setPage }: SidebarProps) {
  return (
    <aside className="sidebar">
      <h2 className="logo">EMS</h2>

      <ul className="menu">
        <li onClick={() => setPage("dashboard")}>🏠 Dashboard</li>
        <li onClick={() => setPage("employees")}>👨‍💼 Employees</li>
        <li onClick={() => setPage("departments")}>🏢 Departments</li>
        <li onClick={() => setPage("reports")}>📊 Reports</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
//i my doing commiting changes