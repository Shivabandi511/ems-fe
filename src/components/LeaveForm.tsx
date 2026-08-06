import { useState } from "react";
import { useLeave } from "../context/LeaveContext";
import "./LeaveForm.css";

const LeaveForm = () => {
  const { addLeave } = useLeave();

  const [employeeName, setEmployeeName] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addLeave({
      id: Date.now(),
      employeeName,
      leaveType,
      fromDate,
      toDate,
      reason,
      status: "Pending",
    });

    setEmployeeName("");
    setLeaveType("");
    setFromDate("");
    setToDate("");
    setReason("");
  };

  return (
    <div className="leave-form-container">
      <form className="leave-form" onSubmit={handleSubmit}>
        <h2>Apply Leave</h2>

        <input
          type="text"
          placeholder="Employee Name"
          value={employeeName}
          onChange={(e) => setEmployeeName(e.target.value)}
          required
        />

        <select
          value={leaveType}
          onChange={(e) => setLeaveType(e.target.value)}
          required
        >
          <option value="">Select Leave Type</option>
          <option value="Annual Leave">Annual Leave</option>
          <option value="Casual Leave">Casual Leave</option>
          <option value="Sick Leave">Sick Leave</option>
          <option value="Unpaid Leave">Unpaid Leave</option>
        </select>

        <label>From Date</label>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          required
        />

        <label>To Date</label>
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          required
        />

        <textarea
          placeholder="Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={4}
          required
        />

        <button type="submit">Apply Leave</button>
      </form>
    </div>
  );
};
export default LeaveForm;
