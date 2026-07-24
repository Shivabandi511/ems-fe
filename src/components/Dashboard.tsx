import "./Dashboard.css";

interface DashboardProps {
  employees: any[];
  setPage: (page: string) => void;
}

const Dashboard = ({ employees, setPage }: DashboardProps) => {
  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;

  return (
    <div className="dashboard">

      {/* Welcome Section */}
      <div className="welcome-section">
        <div>
          <h1>Welcome Back 👋</h1>
          <p>Manage your employees and departments from one dashboard.</p>
        </div>

        <button
          className="add-btn"
          onClick={() => setPage("employees")}
        >
          + Add Employee
        </button>
      </div>

      {/* Dashboard Cards */}
      <div className="cards">

        <div className="card blue">
          <h3>Total Employees</h3>
          <h1>{employees.length}</h1>
        </div>

        <div className="card green">
          <h3>Active Employees</h3>
          <h1>{activeEmployees}</h1>
        </div>

        <div className="card orange">
          <h3>Departments</h3>
          <h1>4</h1>
        </div>

        <div className="card purple">
          <h3>Reports</h3>
          <h1>12</h1>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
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

      {/* Recent Employees */}
      <div className="table-card">

        <h2>Recent Employees</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {employees.length === 0 ? (

              <tr>
                <td colSpan={5}>No Employees Found</td>
              </tr>

            ) : (

              employees.slice(0, 5).map((emp) => (

                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>{emp.email}</td>

                  <td>
                    <span
                      className={
                        emp.status === "Active"
                          ? "active"
                          : "inactive"
                      }
                    >
                      {emp.status}
                    </span>
                  </td>
                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Dashboard;