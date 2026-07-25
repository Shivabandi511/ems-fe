import { useEffect, useRef, useState } from "react";

interface Props {
  employees: any[];
  setEmployees: React.Dispatch<React.SetStateAction<any[]>>;
  onClose: () => void;
}

const EmployeeForm = ({
  employees,
  setEmployees,
  onClose,
}: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Active");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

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
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <div className="employee-form-card">
          <h3>Add New Employee</h3>

          <div className="form-grid">

            <div className="form-group">
              <label>Name</label>
              <input
                ref={inputRef}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Employee Name"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Department"
              />
            </div>

            <div className="form-group">
              <label>Designation</label>
              <input
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Designation"
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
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
              onClick={onClose}
            >
              Cancel
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default EmployeeForm;