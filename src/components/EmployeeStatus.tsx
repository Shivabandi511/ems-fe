import "./EmployeeStatus.css";
import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";

const EmployeeStatus = () => {
  const { employees: localEmployees } = useEmployee();

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
  } = useEmployees();

  if (isLoading) return <h3>Loading...</h3>;

  if (isError) return <h3>Unable to load employees.</h3>;

  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    phone: emp.phone,
    status: "Active" as const,
  }));

  const employees = [
    ...formattedApiEmployees,
    ...localEmployees,
  ];

  return (
    <div className="employee-status">
      <div className="status-header">
        <h2>Employee Status</h2>
      </div>

      <div className="status-list">
        {employees.length > 0 ? (
          employees.slice(0, 5).map((employee) => (
            <div
              className="status-card"
              key={`${employee.id}-${employee.email}`}
            >
              <div className="avatar">
                {employee.name.charAt(0).toUpperCase()}
              </div>

              <div className="employee-info">
                <h4>{employee.name}</h4>
                <p>{employee.department}</p>

                <span
                  className={
                    employee.status === "Active"
                      ? "active"
                      : "inactive"
                  }
                >
                  {employee.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p>No employees available.</p>
        )}
      </div>
    </div>
  );
};

export default EmployeeStatus;