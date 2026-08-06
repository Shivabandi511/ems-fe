import SummaryCards from "../components/SummaryCards";
import LeaveTable from "../components/LeaveTable";
import EmployeeStatus from "../components/EmployeeStatus";
import PayrollOverview from "../components/PayrollOverview";
import RecentLeaveRequests from "../components/RecentLeaveRequests";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Employee Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Welcome to the Employee Management System.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-6">
        <SummaryCards />
      </div>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LeaveTable />
        <EmployeeStatus />
        <PayrollOverview />
        <RecentLeaveRequests />
      </div>
    </div>
  );
};

export default Dashboard;