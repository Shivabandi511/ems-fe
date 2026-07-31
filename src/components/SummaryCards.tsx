import "./SummaryCards.css";
import { Users, UserCheck, UserX, Building2 } from "lucide-react";
import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";

const SummaryCards = () => {
  // Local employees from Context
  const { employees: localEmployees } = useEmployee();

  // API employees from TanStack Query
  const {
    data: apiEmployees = [],
    isLoading,
    isError,
  } = useEmployees();

  if (isLoading) {
    return <h3>Loading Dashboard...</h3>;
  }

  if (isError) {
    return <h3>Unable to load dashboard.</h3>;
  }

  // Convert API data to your Employee model
  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    phone: emp.phone,
    status: "Active" as const,
  }));

  // Merge API + Local Employees
  const employees = [
    ...formattedApiEmployees,
    ...localEmployees,
  ];

  // Dashboard Counts
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
  ).length;

  const totalDepartments = new Set(
    employees.map((emp) => emp.department)
  ).size;

  const cards = [
    {
      title: "Total Employees",
      value: totalEmployees,
      icon: <Users size={28} />,
      color: "#2563eb",
    },
    {
      title: "Active Employees",
      value: activeEmployees,
      icon: <UserCheck size={28} />,
      color: "#16a34a",
    },
    {
      title: "Inactive Employees",
      value: inactiveEmployees,
      icon: <UserX size={28} />,
      color: "#dc2626",
    },
    {
      title: "Departments",
      value: totalDepartments,
      icon: <Building2 size={28} />,
      color: "#f59e0b",
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card, index) => (
        <div className="summary-card" key={index}>
          <div
            className="summary-icon"
            style={{ backgroundColor: card.color }}
          >
            {card.icon}
          </div>

          <div className="summary-content">
            <h4>{card.title}</h4>
            <h2>{card.value}</h2>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;