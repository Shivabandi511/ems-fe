import "./Reports.css";

const Reports = () => {
  return (
    <div className="reports">

      <h2>Reports</h2>

      <div className="report-cards">

        <div className="card">
          <h3>Total Employees</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Active Employees</h3>
          <p>98</p>
        </div>

        <div className="card">
          <h3>Inactive Employees</h3>
          <p>22</p>
        </div>

        <div className="card">
          <h3>Total Departments</h3>
          <p>4</p>
        </div>

      </div>

    </div>
  );
};

export default Reports;