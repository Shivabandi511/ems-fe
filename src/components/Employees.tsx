import { useState } from "react";
import "./Employees.css";
import EmployeeForm from "./EmployeeForm";

interface Props {
  employees: any[];
  setEmployees: React.Dispatch<React.SetStateAction<any[]>>;
}

const Employees = ({ employees, setEmployees }: Props) => {
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Active");

  const addEmployee = () => {
    if (!name || !department || !designation || !phone || !email) {
      alert("Please fill all fields");
      return;
    }

    const employee = {
      id: Date.now(),
      name,
      department,
      designation,
      phone,
      email,
      status,
    };

    setEmployees([...employees, employee]);

    setName("");
    setDepartment("");
    setDesignation("");
    setPhone("");
    setEmail("");
    setStatus("Active");

    setShowForm(false);
  };

  const deleteEmployee = (id: number) => {
    setEmployees(employees.filter((e) => e.id !== id));
  };

  const toggleStatus = (id: number) => {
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

      <div className="employee-header">
        <h2>Employees</h2>

        <button
          className="add-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Employee
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">

          <div className="modal">

            <div className="employee-form-card">

              <h3>Add New Employee</h3>

              <div className="form-grid">

                <div className="form-group">
                  <label>Employee Name</label>

                  <input
                    type="text"
                    placeholder="Enter employee name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Department</label>

                  <input
                    type="text"
                    placeholder="Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Designation</label>

                  <input
                    type="text"
                    placeholder="Software Engineer"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>

                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

              </div>

              <div className="button-group">

                <button
                  className="submit-btn"
                  onClick={addEmployee}
                >
                  Save Employee
                </button>

                <button
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={8}>No Employees Found</td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>{emp.designation}</td>
                <td>{emp.phone}</td>
                <td>{emp.email}</td>

                <td>
                  <span
                    style={{
                      color:
                        emp.status === "Active" ? "green" : "red",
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