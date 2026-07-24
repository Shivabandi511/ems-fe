import "./Header.css";

interface HeaderProps {
  setPage: (page: string) => void;
}

const Header = ({ setPage }: HeaderProps) => {
  return (
    <header className="header">

      <div className="top-header">

        <div className="logo">
          🏢 EmployeeHub
        </div>

        <div className="search">

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

        <div className="header-right">

         

        </div>

      </div>

      <nav className="navbar">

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

      

       

      </nav>

    </header>
  );
};

export default Header;