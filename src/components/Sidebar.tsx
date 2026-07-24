import "./Sidebar.css";

interface Props {
  setPage: (page: string) => void;
}

const Sidebar = ({ setPage }: Props) => {
  return (
    <div className="sidebar">
      <button onClick={() => setPage("dashboard")}>
        🏠 Dashboard
      </button>

      <button onClick={() => setPage("employees")}>
        👥 Employees
      </button>

      <button onClick={() => setPage("departments")}>
        🏢 Departments
      </button>

      <button onClick={() => setPage("reports")}>
        📊 Reports
      </button>
    </div>
  );
};

export default Sidebar;