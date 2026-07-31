import { useState } from "react";
import "./Employees.css";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";

const Employees = () => {
  const navigate = useNavigate();

  const {
    employees,
    deleteEmployee,
  } = useEmployee();

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toString().includes(search);

    const matchesDepartment =
      departmentFilter === "All" ||
      emp.department === departmentFilter;

    const matchesStatus =
      statusFilter === "All" ||
      emp.status === statusFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesStatus
    );
  });

  return (
    <div className="employees">

      <div className="employee-header">

        <h2>Employees</h2>

        <button
          className="add-btn"
          onClick={() => navigate("/employees/add")}
        >
          + Add Employee
        </button>

      </div>

      <div className="top-controls">

        <input
          className="search-box"
          type="text"
          placeholder="Search by ID or Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={departmentFilter}
          onChange={(e) =>
            setDepartmentFilter(e.target.value)
          }
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
          <option value="Support">Support</option>
          <option value="Operations">Operations</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {filteredEmployees.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: "center" }}>
                No Employees Available
              </td>
            </tr>
          ) : (
            filteredEmployees.map((emp) => (
              <tr key={emp.id}>

                <td>{emp.id}</td>

                <td>{emp.name}</td>

                <td>{emp.email}</td>

                <td>{emp.department}</td>

                <td>{emp.phone}</td>

                <td>{emp.status}</td>

                <td className="action-buttons">

                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate(`/employee/${emp.id}`)
                    }
                  >
                    View
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      navigate(`/employees/edit/${emp.id}`)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Delete this employee?"
                        )
                      ) {
                        deleteEmployee(emp.id);
                      }
                    }}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
};

export default Employees;