import React, { useEffect, useRef, useState } from "react";

interface Props {
  employees: any[];
  setEmployees: React.Dispatch<React.SetStateAction<any[]>>;
  onClose: () => void;
}

const EmployeeForm = ({ employees, setEmployees, onClose }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Active");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addEmployee = () => {
    if (!name || !department || !phone || !email) {
      alert("Please fill all fields.");
      return;
    }

    const employee = {
      id: `EMP${1001 + employees.length}`,
      name,
      department,
      phone,
      email,
      status,
    };

    setEmployees([...employees, employee]);

    setName("");
    setDepartment("");
    setPhone("");
    setEmail("");
    setStatus("Active");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="employee-form-card">
          <h3>Add New Employee</h3>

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
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="button-group">
            <button className="submit-btn" onClick={addEmployee}>
              Save Employee
            </button>

            <button className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
