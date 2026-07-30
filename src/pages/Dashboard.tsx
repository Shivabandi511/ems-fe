import "./Dashboard.css";
import SummaryCards from "../components/SummaryCards";
import LeaveTable from "../components/LeaveTable";
import EmployeeStatus from "../components/EmployeeStatus";
import PayrollOverview from "../components/PayrollOverview";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <SummaryCards />

      <div className="dashboard-grid">
        <LeaveTable />
        <EmployeeStatus />
      </div>

      <PayrollOverview />
    </div>
  );
};

export default Dashboard;