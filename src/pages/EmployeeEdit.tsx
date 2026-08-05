import { updateEmployee as updateEmployeeApi } from "../api/employeeApi";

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

  const handleUpdate = async () => {
    if (!name || !email || !department || !phone) {
      setApiError("Please fill all required fields.");
      return;
    }

    setApiError("");
    setSuccessMessage("");

    const updatedEmployee = {
      name,
      email,
      department,
      phone,
      designation: employee.designation,
      status,
    };

    try {
      setLoading(true);

      await updateEmployeeApi(employee.id, updatedEmployee);

      updateEmployee({
        ...employee,
        ...updatedEmployee,
      });

      setSuccessMessage("Employee updated successfully!");

      setTimeout(() => {
        navigate("/employees");
      }, 1000);

    } catch (error) {
      console.error(error);
      setApiError("Failed to update employee.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-form-page">
      <div className="employee-form-card">

        <h2>Edit Employee</h2>

        {apiError && (
          <div className="mb-4 rounded-lg border border-red-300 bg-red-100 p-3 text-red-700">
            {apiError}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 rounded-lg border border-green-300 bg-green-100 p-3 text-green-700">
            {successMessage}
          </div>
        )}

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
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Employee"}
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