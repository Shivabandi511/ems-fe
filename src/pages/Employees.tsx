import "./Employees.css";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";

const Employees = () => {
  const navigate = useNavigate();
  const { employees } = useEmployee();

  return (
    <div className="employees">
      <div className="employee-header">
        <h2>Employees</h2>

        <button
          className="add-btn"
          onClick={() => navigate("/employees/add")}
        >
          + Add Employee
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={6}>No Employees Available</td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.phone}</td>
                <td>{emp.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Employees;