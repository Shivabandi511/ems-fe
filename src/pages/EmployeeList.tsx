import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";
import "./EmployeeList.css";

function EmployeeList() {
  const navigate = useNavigate();

  const { employees: localEmployees, deleteEmployee } = useEmployee();

  console.log("Context Employees:", localEmployees);

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
    error,
  } = useEmployees();

  // Search
  const [search, setSearch] = useState("");

  // Filters
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // API Employees
  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    status: "Active" as const,
    phone: emp.phone,
    isApi: true,
  }));

  console.log("API Employees:", formattedApiEmployees);

  // Local Employees
  const formattedLocalEmployees = localEmployees.map((emp) => ({
    ...emp,
    isApi: false,
  }));

  console.log("Formatted Local Employees:", formattedLocalEmployees);

  // Merge Employees
  const allEmployees = [
    ...formattedApiEmployees,
    ...formattedLocalEmployees,
  ];

  console.log("All Employees:", allEmployees);

  // Search + Filter
  const filteredEmployees = allEmployees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.id.toString().includes(search);

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    const matchesStatus =
      statusFilter === "All" ||
      employee.status === statusFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesStatus
    );
  });

  console.log("Filtered Employees:", filteredEmployees);

  if (isLoading) {
    return (
      <div className="employee-list">
        <h2>Loading employees...</h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="employee-list">
        <h2>Error: {(error as Error).message}</h2>
      </div>
    );
  }

  return (
    <div className="employee-list">
      <div className="employee-header">
        <h2>Employee List</h2>

        <button
          className="add-btn"
          onClick={() => navigate("/employees/add")}
        >
          Add Employee
        </button>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Search by ID or Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-container">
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
            <th>Designation</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: "center" }}>
                No Employees Found
              </td>
            </tr>
          ) : (
            filteredEmployees.map((employee) => (
              <tr key={`${employee.id}-${employee.email}`}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>
                <td>{employee.designation}</td>
                <td>{employee.status}</td>

                <td className="action-buttons">
                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate(`/employee/${employee.id}`)
                    }
                  >
                    View
                  </button>

                  {!employee.isApi && (
                    <>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/employees/edit/${employee.id}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteEmployee(employee.id)
                        }
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;