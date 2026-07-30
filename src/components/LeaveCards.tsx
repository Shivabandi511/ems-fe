import "./LeaveCards.css";
import {
  CalendarDays,
  CalendarCheck,
  Clock3,
  CalendarX2,
} from "lucide-react";
import { useLeave } from "../context/LeaveContext";

const LeaveCards = () => {
  const { leaves } = useLeave();

  const annualLeaves = leaves.filter(
    (leave) => leave.leaveType === "Annual Leave"
  ).length;

  const approvedLeaves = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const pendingLeaves = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const rejectedLeaves = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  const cards = [
    {
      title: "Annual Leave",
      value: annualLeaves,
      icon: <CalendarDays />,
      color: "#2563eb",
    },
    {
      title: "Approved",
      value: approvedLeaves,
      icon: <CalendarCheck />,
      color: "#16a34a",
    },
    {
      title: "Pending",
      value: pendingLeaves,
      icon: <Clock3 />,
      color: "#f59e0b",
    },
    {
      title: "Rejected",
      value: rejectedLeaves,
      icon: <CalendarX2 />,
      color: "#ef4444",
    },
  ];

  return (
    <div className="leave-cards">
      {cards.map((card, index) => (
        <div className="leave-card" key={index}>
          <div
            className="leave-icon"
            style={{ background: card.color }}
          >
            {card.icon}
          </div>

          <div>
            <h5>{card.title}</h5>
            <h2>{card.value}</h2>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LeaveCards;