import { useEmployee } from "../context/EmployeeContext";
import { useNavigate } from "react-router-dom";
import "./EmployeeList.css";

function EmployeeList() {
  const { employees } = useEmployee();
  const navigate = useNavigate();

  return (
    <div className="employee-list">

      <div className="employee-header">
        <h2>Employee List</h2>

        <button
          className="add-btn"
          onClick={() => navigate("/employees/add")}
        >
          Add Employee
        </button>
      </div>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {employees.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: "center" }}>
                No Employees Found
              </td>
            </tr>
          ) : (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>
                <td>{employee.designation}</td>
                <td>{employee.status}</td>

                <td>
                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate(`/employee/${employee.id}`)
                    }
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default EmployeeList;