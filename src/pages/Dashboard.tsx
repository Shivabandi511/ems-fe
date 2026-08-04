import SummaryCards from "../components/SummaryCards";
import LeaveTable from "../components/LeaveTable";
import EmployeeStatus from "../components/EmployeeStatus";
import PayrollOverview from "../components/PayrollOverview";
import RecentLeaveRequests from "../components/RecentLeaveRequests";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Dashboard Title */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Employee Dashboard
          </h1>
          <p className="mt-1 text-slate-500">
            Monitor employees, payroll and daily activities.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-8">
        <SummaryCards />
      </div>

      {/* Second Row */}
      <div className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

        <LeaveTable />

        <EmployeeStatus />

      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        <PayrollOverview />

        <RecentLeaveRequests />

      </div>

    </div>
  );
};

export default Dashboard;