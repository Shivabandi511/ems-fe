import { useState } from "react";
import "./Employees.css";
import EmployeeForm from "../components/EmployeeForm";

interface Props {
  employees: any[];
  setEmployees: React.Dispatch<React.SetStateAction<any[]>>;
}

const Employees = ({ employees, setEmployees }: Props) => {
  const [showForm, setShowForm] = useState(false);

  const deleteEmployee = (id: string | number) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const toggleStatus = (id: string | number) => {
    const updatedEmployees = employees.map((emp) =>
      emp.id === id
        ? {
            ...emp,
            status: emp.status === "Active" ? "Inactive" : "Active",
          }
        : emp
    );

    setEmployees(updatedEmployees);
  };

  return (
    <div className="employees">
      {/* Header */}
      <div className="employee-header">
        <h2>Employees</h2>

        <button
          className="add-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Employee
        </button>
      </div>

      {/* Employee Form Popup */}
      {showForm && (
        <EmployeeForm
          employees={employees}
          setEmployees={setEmployees}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* Employee Table */}
      <table>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={7}>No Employees Available</td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>{emp.phone}</td>
                <td>{emp.email}</td>

                <td>
                  <span
                    style={{
                      color: emp.status === "Active" ? "green" : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {emp.status}
                  </span>
                </td>

                <td>
                  <button
                    className="status-btn"
                    onClick={() => toggleStatus(emp.id)}
                  >
                    {emp.status === "Active"
                      ? "Deactivate"
                      : "Activate"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteEmployee(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Employees;