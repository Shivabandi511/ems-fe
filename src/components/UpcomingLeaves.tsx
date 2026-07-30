import "./UpcomingLeaves.css";
import { useLeave } from "../context/LeaveContext";

const UpcomingLeaves = () => {
  const { leaves } = useLeave();

  const today = new Date();

  const upcomingLeaves = leaves.filter((leave) => {
    return (
      leave.status === "Approved" &&
      new Date(leave.fromDate) >= today
    );
  });

  return (
    <div className="upcoming-leaves">
      <div className="upcoming-header">
        <h2>Upcoming Leaves</h2>
      </div>

      {upcomingLeaves.length > 0 ? (
        upcomingLeaves.map((leave) => (
          <div className="leave-item" key={leave.id}>
            <div className="leave-info">
              <h4>{leave.employeeName}</h4>
              <p>{leave.leaveType}</p>
              <span>
                {leave.fromDate} - {leave.toDate}
              </span>
            </div>

            <span className="approved-badge">
              {leave.status}
            </span>
          </div>
        ))
      ) : (
        <div className="empty-state">
          No upcoming approved leaves.
        </div>
      )}
    </div>
  );
};

export default UpcomingLeaves;