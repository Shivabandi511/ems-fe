import "./EmployeeStatus.css";
import { useEmployee } from "../context/EmployeeContext";

const EmployeeStatus = () => {
  const { employees } = useEmployee();

  return (
    <div className="employee-status">
      <div className="status-header">
        <h2>Employee Status</h2>
      </div>

      <div className="status-list">
        {employees.length > 0 ? (
          employees.slice(0, 5).map((employee) => (
            <div className="status-card" key={employee.id}>
              <div className="avatar">
                {employee.name.charAt(0).toUpperCase()}
              </div>

              <div className="employee-info">
                <h4>{employee.name}</h4>
                <p>{employee.department}</p>
              </div>

            </div>
          ))
        ) : (
          <p className="empty-message">No employees available.</p>
        )}
      </div>
    </div>
  );
};

export default EmployeeStatus;