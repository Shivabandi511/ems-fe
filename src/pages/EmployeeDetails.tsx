import { useParams, useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";
import "./EmployeeDetails.css";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees } = useEmployee();

  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {
    return (
      <div className="employee-details">
        <h2>Employee Not Found</h2>

        <button onClick={() => navigate("/employees")}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="employee-details">

      <div className="details-card">

        <div className="profile-circle">
          {employee.name.charAt(0)}
        </div>

        <h2>{employee.name}</h2>

        <div className="detail-row">
          <span>ID</span>
          <p>{employee.id}</p>
        </div>

        <div className="detail-row">
          <span>Email</span>
          <p>{employee.email}</p>
        </div>

        <div className="detail-row">
          <span>Department</span>
          <p>{employee.department}</p>
        </div>

        <div className="detail-row">
          <span>Designation</span>
          <p>{employee.designation}</p>
        </div>

        <div className="detail-row">
          <span>Status</span>
          <p>{employee.status}</p>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/employees")}
        >
          Back to Employee List
        </button>

      </div>

    </div>
  );
}

export default EmployeeDetails;