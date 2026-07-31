import { useParams, useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";
import "./EmployeeDetails.css";

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { employees: localEmployees } = useEmployee();

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
    error,
  } = useEmployees();

  if (isLoading) {
    return (
      <div className="employee-details">
        <h2>Loading Employee...</h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="employee-details">
        <h2>{(error as Error).message}</h2>
      </div>
    );
  }

  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    status: "Active" as const,
    phone: emp.phone,
  }));

  const allEmployees = [
    ...formattedApiEmployees,
    ...localEmployees,
  ];

  const employee = allEmployees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {
    return (
      <div className="employee-details">
        <h2>Employee Not Found</h2>

        <button
          className="back-btn"
          onClick={() => navigate("/employees")}
        >
          Back to Employees
        </button>
      </div>
    );
  }

  return (
    <div className="employee-details">
      <div className="details-card">

        <div className="avatar">
          {employee.name.charAt(0).toUpperCase()}
        </div>

        <h2>{employee.name}</h2>

        <div className="details-info">
          <p><strong>Employee ID:</strong> {employee.id}</p>
          <p><strong>Name:</strong> {employee.name}</p>
          <p><strong>Email:</strong> {employee.email}</p>
          <p><strong>Department:</strong> {employee.department}</p>
          <p><strong>Designation:</strong> {employee.designation}</p>
          <p><strong>Status:</strong> {employee.status}</p>

          {"phone" in employee && (
            <p><strong>Phone:</strong> {employee.phone}</p>
          )}
        </div>

        <div className="buttons">
          <button
            className="back-btn"
            onClick={() => navigate("/employees")}
          >
            Back
          </button>

          <button
            className="edit-btn"
            onClick={() =>
              navigate(`/employees/edit/${employee.id}`)
            }
          >
            Edit
          </button>
        </div>

      </div>
    </div>
  );
};

export default EmployeeDetails;