import "./PayrollOverview.css";
import { useEmployee } from "../context/EmployeeContext";
import { IndianRupee, Users, UserCheck, UserX } from "lucide-react";

const PayrollOverview = () => {
  const { employees } = useEmployee();

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;
  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
  ).length;

  // Example calculation based on employee count
  const estimatedPayroll = totalEmployees * 30000;

  return (
    <div className="payroll-overview">
      <h2>Payroll Overview</h2>

      <div className="payroll-grid">
        <div className="payroll-card">
          <IndianRupee size={28} />
          <div>
            <h4>Estimated Payroll</h4>
            <h3>₹ {estimatedPayroll.toLocaleString()}</h3>
          </div>
        </div>

        <div className="payroll-card">
          <Users size={28} />
          <div>
            <h4>Total Employees</h4>
            <h3>{totalEmployees}</h3>
          </div>
        </div>

        <div className="payroll-card">
          <UserCheck size={28} />
          <div>
            <h4>Active Employees</h4>
            <h3>{activeEmployees}</h3>
          </div>
        </div>

        <div className="payroll-card">
          <UserX size={28} />
          <div>
            <h4>Inactive Employees</h4>
            <h3>{inactiveEmployees}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollOverview;