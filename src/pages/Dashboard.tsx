import "./Dashboard.css";
import { useEmployee } from "../context/EmployeeContext";

function Dashboard() {

  const { employees } = useEmployee();

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="dashboard">

      <h1>Welcome Back 👋</h1>

      <div className="cards">

        <div className="card">
          <h3>Total Employees</h3>
          <h2>{totalEmployees}</h2>
        </div>

        <div className="card">
          <h3>Active Employees</h3>
          <h2>{activeEmployees}</h2>
        </div>

        <div className="card">
          <h3>Inactive Employees</h3>
          <h2>{inactiveEmployees}</h2>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <h2>{departments}</h2>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;