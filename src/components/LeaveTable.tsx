import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";
import "./LeaveTable.css";

const LeaveTable = () => {
  const { employees: localEmployees } = useEmployee();

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
  } = useEmployees();

  if (isLoading) {
    return <h3>Loading...</h3>;
  }

  if (isError) {
    return <h3>Unable to load employees.</h3>;
  }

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
    <div className="leave-table">
      <h2>Employee Directory</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.slice(0, 5).map((emp) => (
              <tr key={`${emp.id}-${emp.email}`}>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>{emp.email}</td>
                <td>{emp.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4}>No employees available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveTable;