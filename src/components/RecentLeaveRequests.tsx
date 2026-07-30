import "./RecentLeaveRequests.css";
import { useLeave } from "../context/LeaveContext";

const RecentLeaveRequests = () => {
  const { leaves, updateLeaveStatus, deleteLeave } = useLeave();

  return (
    <div className="recent-requests">
      <div className="recent-header">
        <h2>Recent Leave Requests</h2>
      </div>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {leaves.length > 0 ? (
            leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.employeeName}</td>
                <td>{leave.leaveType}</td>
                <td>{leave.fromDate}</td>
                <td>{leave.toDate}</td>
                <td>{leave.reason}</td>

                <td>
                  <span
                    className={`status ${leave.status.toLowerCase()}`}
                  >
                    {leave.status}
                  </span>
                </td>

                <td className="actions">
                  <button
                    className="approve-btn"
                    onClick={() =>
                      updateLeaveStatus(leave.id, "Approved")
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() =>
                      updateLeaveStatus(leave.id, "Rejected")
                    }
                  >
                    Reject
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteLeave(leave.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="empty">
                No Leave Requests Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RecentLeaveRequests;