import "./PayrollOverview.css";
import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";
import {
  IndianRupee,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

const PayrollOverview = () => {
  // Local employees
  const { employees: localEmployees } = useEmployee();

  // API employees
  const {
    data: apiEmployees = [],
    isLoading,
    isError,
  } = useEmployees();

  if (isLoading) {
    return (
      <div className="payroll-overview">
        <h2>Loading Payroll...</h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="payroll-overview">
        <h2>Unable to load payroll.</h2>
      </div>
    );
  }

  // Convert API employees to your Employee model
  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    phone: emp.phone,
    status: "Active" as const,
  }));

  // Merge API + Local employees
  const employees = [
    ...formattedApiEmployees,
    ...localEmployees,
  ];

  // Dashboard calculations
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
  ).length;

  // Example salary calculation
  const salaryPerEmployee = 30000;

  const estimatedPayroll =
    totalEmployees * salaryPerEmployee;

  return (
    <div className="payroll-overview">
      <h2>Payroll Overview</h2>

      <div className="payroll-grid">

        <div className="payroll-card">
          <IndianRupee size={28} />

          <div>
            <h4>Estimated Payroll</h4>

            <h3>
              ₹ {estimatedPayroll.toLocaleString()}
            </h3>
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