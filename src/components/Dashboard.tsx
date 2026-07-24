import "./Dashboard.css";

interface DashboardProps {
  employees: any[];
  setEmployees: React.Dispatch<React.SetStateAction<any[]>>;
}

const Dashboard = ({ employees }: DashboardProps) => {
  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h2>📊 Dashboard</h2>

        <button className="add-btn">
          + Add Employee
        </button>
      </div>

      {/* Summary Cards */}

      <div className="cards">

        <div className="card">
          <h3>Total Employees</h3>
          <h1>{employees.length}</h1>
        </div>

        <div className="card">
          <h3>Active Employees</h3>
          <h1>
            {
              employees.filter(
                (emp) => emp.status === "Active"
              ).length
            }
          </h1>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <h1>4</h1>
        </div>

        <div className="card">
          <h3>New Employees</h3>
          <h1>{employees.length}</h1>
        </div>

      </div>

      {/* Recent Employees */}

      <div className="table-container">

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
                <td colSpan={5}>
                  No Employees Available
                </td>
              </tr>

            ) : (

              employees.slice(0, 5).map((employee) => (

                <tr key={employee.id}>

                  <td>{employee.id}</td>

                  <td>{employee.name}</td>

                  <td>{employee.department}</td>

                  <td>{employee.email}</td>

                  <td>
                    <span
                      className={
                        employee.status === "Active"
                          ? "active"
                          : "inactive"
                      }
                    >
                      {employee.status}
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