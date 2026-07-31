import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";
import "./EmployeeForm.css";

const EmployeeForm = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const { addEmployee } = useEmployee();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSave = () => {
    if (!name || !email || !department || !phone) {
      alert("Please fill all fields.");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name,
      email,
      department,
      phone,
      designation: "Employee",
      status,
    };

    console.log("New Employee:", newEmployee);

    addEmployee(newEmployee);

    alert("Employee added successfully!");

    navigate("/employees");
  };

  return (
    <div className="employee-form-page">
      <div className="employee-form-card">
        <h2>Add New Employee</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Employee Name</label>
            <input
              ref={inputRef}
              type="text"
              placeholder="Enter Employee Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Operations">Operations</option>
              <option value="Support">Support</option>
            </select>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "Active" | "Inactive")
              }
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="button-group">
          <button
            type="button"
            className="submit-btn"
            onClick={handleSave}
          >
            Save Employee
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/employees")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;