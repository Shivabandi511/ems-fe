import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";
import EmployeeCard from "../components/EmployeeCard";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function EmployeeList() {
  const navigate = useNavigate();

  const { employees: localEmployees, deleteEmployee } = useEmployee();

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
    error,
  } = useEmployees();

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    phone: emp.phone,
    status: "Active" as const,
    isApi: true,
  }));

  const formattedLocalEmployees = localEmployees.map((emp) => ({
    ...emp,
    isApi: false,
  }));

  const allEmployees = [
    ...formattedApiEmployees,
    ...formattedLocalEmployees,
  ];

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

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-xl font-semibold">
          Loading Employees...
        </h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-red-600 font-semibold">
          {(error as Error).message}
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      {/* Header */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Employees
          </h1>

          <p className="text-gray-500">
            Manage all employees in one place.
          </p>
        </div>

        <Button
          className="bg-black hover:bg-gray-800"
          onClick={() => navigate("/employees/add")}
        >
          + Add Employee
        </Button>

      </div>

      {/* Search */}

      <div className="mb-6">
        <Input
          placeholder="Search by ID or Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-11 max-w-md"
        />
      </div>

      {/* Filters */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row">

        <select
          className="h-11 rounded-lg border border-gray-300 bg-white px-4"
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
          className="h-11 rounded-lg border border-gray-300 bg-white px-4"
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

      {/* Employee Cards */}

      {filteredEmployees.length === 0 ? (
        <div className="rounded-xl bg-white p-12 text-center shadow">
          <h2 className="text-xl font-semibold">
            No Employees Found
          </h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={`${employee.id}-${employee.email}`}
              employee={employee}
              deleteEmployee={deleteEmployee}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default EmployeeList;