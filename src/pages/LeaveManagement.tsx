import LeaveCards from "../components/LeaveCards";
import LeaveBalance from "../components/LeaveBalance";
import UpcomingLeaves from "../components/UpcomingLeaves";
import EmployeeStatus from "../components/EmployeeStatus";
import RecentLeaveRequests from "../components/RecentLeaveRequests";
import { useNavigate } from "react-router-dom";

import "./LeaveManagement.css";

const LeaveManagement = () => {
  const navigate = useNavigate();

  return (
    <div className="leave-dashboard">

      <div className="leave-header">
        <h1>Leave Management</h1>

        <button
          className="apply-btn"
          onClick={() => navigate("/leave/apply")}
        >
          Apply Leave
        </button>
      </div>

      <LeaveCards />

      <div className="leave-middle">
        <LeaveBalance />
        <UpcomingLeaves />
        <EmployeeStatus />
      </div>

      <RecentLeaveRequests />
    </div>
  );
};

export default LeaveManagement;