import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";
import "../components/EmployeeForm.css";

const EmployeeEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    employees: localEmployees,
    updateEmployee,
  } = useEmployee();

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
  } = useEmployees();

  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    phone: emp.phone,
    status: "Active" as const,
  }));

  const allEmployees = [
    ...formattedApiEmployees,
    ...localEmployees,
  ];

  const employee = allEmployees.find(
    (emp) => emp.id === Number(id)
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setDepartment(employee.department);
      setPhone(employee.phone);
      setStatus(employee.status);
    }
  }, [employee]);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>Error loading employee.</h2>;
  }

  if (!employee) {
    return <h2>Employee Not Found</h2>;
  }

  const handleUpdate = () => {
    updateEmployee({
      ...employee,
      name,
      email,
      department,
      phone,
      status,
    });

    alert("Employee Updated Successfully");

    navigate("/employees");
  };

  return (
    <div className="employee-form-page">
      <div className="employee-form-card">

        <h2>Edit Employee</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Name</label>

            <input
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Department</label>

            <input
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Phone</label>

            <input
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Status</label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value as "Active" | "Inactive"
                )
              }
            >
              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>
          </div>

        </div>

        <div className="button-group">

          <button
            className="submit-btn"
            onClick={handleUpdate}
          >
            Update Employee
          </button>

          <button
            className="cancel-btn"
            onClick={() =>
              navigate("/employees")
            }
          >
            Cancel
          </button>

        </div>

      </div>
    </div>
  );
};

export default EmployeeEdit;