import "./Departments.css";

const departments = [
  {
    id: 1,
    name: "Information Technology",
    manager: "John Doe",
    employees: 25,
    status: "Active",
  },
  {
    id: 2,
    name: "Human Resources",
    manager: "Rahul Sharma",
    employees: 12,
    status: "Active",
  },
  {
    id: 3,
    name: "Finance",
    manager: "Priya Singh",
    employees: 15,
    status: "Active",
  },
  {
    id: 4,
    name: "Marketing",
    manager: "David Wilson",
    employees: 10,
    status: "Inactive",
  },
];

const Departments = () => {
  return (
    <div className="departments">

      <div className="department-header">
        <h2>🏢 Departments</h2>

        <button className="add-btn">
          + Add Department
        </button>
      </div>

      <div className="department-cards">

        <div className="card">
          <h3>Total Departments</h3>
          <h1>{departments.length}</h1>
        </div>

        <div className="card">
          <h3>Total Employees</h3>
          <h1>
            {departments.reduce((sum, dept) => sum + dept.employees, 0)}
          </h1>
        </div>

        <div className="card">
          <h3>Active Departments</h3>
          <h1>
            {departments.filter((d) => d.status === "Active").length}
          </h1>
        </div>

      </div>

      <div className="table-card">

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Department</th>
              <th>Manager</th>
              <th>Employees</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id}>
                <td>{dept.id}</td>
                <td>{dept.name}</td>
                <td>{dept.manager}</td>
                <td>{dept.employees}</td>

                <td>
                  <span
                    className={
                      dept.status === "Active"
                        ? "active"
                        : "inactive"
                    }
                  >
                    {dept.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </div>
  );
};

export default Departments;