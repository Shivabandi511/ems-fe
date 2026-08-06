import "./LeaveBalance.css";
import { useLeave } from "../context/LeaveContext";

const LeaveBalance = () => {
  const { leaves } = useLeave();

  const leaveTypes = [
    "Annual Leave",
    "Casual Leave",
    "Sick Leave",
    "Unpaid Leave",
  ];

  const allocation: Record<string, number> = {
    "Annual Leave": 20,
    "Casual Leave": 12,
    "Sick Leave": 10,
    "Unpaid Leave": 365,
  };

  return (
    <div className="leave-balance">
      <div className="leave-balance-header">
        <h2>Leave Balance Overview</h2>
      </div>

      <table>
        <thead>
          <tr>
            <th>Leave Type</th>
            <th>Allocated</th>
            <th>Used</th>
            <th>Approved</th>
            <th>Remaining</th>
          </tr>
        </thead>

        <tbody>
          {leaveTypes.map((type) => {
            const typeLeaves = leaves.filter(
              (leave) => leave.leaveType === type
            );

            const used = typeLeaves.length;

            const approved = typeLeaves.filter(
              (leave) => leave.status === "Approved"
            ).length;

            const remaining = allocation[type] - approved;

            return (
              <tr key={type}>
                <td>{type}</td>
                <td>{allocation[type]}</td>
                <td>{used}</td>
                <td>{approved}</td>
                <td>{remaining}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveBalance;
