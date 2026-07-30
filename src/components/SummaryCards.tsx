import "./SummaryCards.css";
import { Users, UserCheck, UserX, Building2 } from "lucide-react";
import { useEmployee } from "../context/EmployeeContext";

const SummaryCards = () => {
  const { employees } = useEmployee();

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