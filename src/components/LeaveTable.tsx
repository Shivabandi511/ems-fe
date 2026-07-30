import "./LeaveTable.css";
import { useEmployee } from "../context/EmployeeContext";

const LeaveTable = () => {
  const { employees } = useEmployee();

  return (
    <div className="leave-table">
      <div className="table-header">
        <h2>Employee Directory</h2>
      </div>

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
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.email}</td>
                <td>
                  <span
                    className={
                      employee.status === "Active"
                        ? "status active"
                        : "status inactive"
                    }
                  >
                    {employee.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="no-data">
                No employees available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveTable;