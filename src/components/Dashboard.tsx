import "./Dashboard.css";

interface DashboardProps {
  employees: any[];
  setPage: (page: string) => void;

  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;

  departmentFilter: string;
  setDepartmentFilter: React.Dispatch<React.SetStateAction<string>>;

  statusFilter: string;
  setStatusFilter: React.Dispatch<React.SetStateAction<string>>;
}

const Dashboard = ({
  employees,
  setPage,
  search,
  setSearch,
  departmentFilter,
  setDepartmentFilter,
  statusFilter,
  setStatusFilter,
}: DashboardProps) => {

  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;

  const departmentCount = new Set(
    employees.map((emp) => emp.department)
  ).size;

  const filteredEmployees = employees.filter((emp) => {

    const keyword = search.toLowerCase();

    const matchesSearch =
      emp.name.toLowerCase().includes(keyword) ||
      emp.id.toString().toLowerCase().includes(keyword);

    const matchesDepartment =
      departmentFilter === "" ||
      emp.department === departmentFilter;

    const matchesStatus =
      statusFilter === "" ||
      emp.status === statusFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesStatus
    );

  });

  return (
    <div className="dashboard">

      {/* Welcome */}

      <div className="welcome-section">

        <div>
          <h1>Welcome Back </h1>

          <p>
            Manage your employees and departments from one dashboard.
          </p>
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
          <h1>{departmentCount}</h1>
        </div>

        <div className="card purple">
          <h3>Reports</h3>
          <h1>12</h1>
        </div>

      </div>

      {/* Search */}

      <div className="search-filter">

        <input
          type="text"
          placeholder="🔍 Search by Employee ID or Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={departmentFilter}
          onChange={(e) =>
            setDepartmentFilter(e.target.value)
          }
        >
          <option value="">All Departments</option>
          <option value="IT">IT</option>
          <option value="Non-IT">Non-IT</option>
          <option value="Marketing">Marketing</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
          <option value="Operations">Operations</option>
          <option value="Support">Support</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
        >
          <option value="">All Employees</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      {/* Table */}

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

            {filteredEmployees.length === 0 ? (

              <tr>

                <td colSpan={5}>
                  No Employees Found
                </td>

              </tr>

            ) : (

              filteredEmployees.slice(0, 5).map((emp) => (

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
}
export default Dashboard;