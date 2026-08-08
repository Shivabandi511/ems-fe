import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";

import EmployeeCard from "../components/EmployeeCard";
import EmployeeTable from "../components/EmployeeTable";
import SearchFilter from "../components/SearchFilter";
import Pagination from "../components/Pagination";

import { Button } from "@/components/ui/button";

const EmployeeList = () => {
  const navigate = useNavigate();

  const { employees, deleteEmployee } = useEmployee();

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  const employeesPerPage = 5;

  useEffect(() => {
    setCurrentPage(1);
  }, [search, departmentFilter, statusFilter]);

  const filteredEmployees = employees.filter((employee) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      employee.name.toLowerCase().includes(keyword) ||
      employee.email.toLowerCase().includes(keyword) ||
      employee.department.toLowerCase().includes(keyword) ||
      employee.designation.toLowerCase().includes(keyword) ||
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

  const totalPages = Math.ceil(
    filteredEmployees.length / employeesPerPage
  );

  const indexOfLastEmployee =
    currentPage * employeesPerPage;

  const indexOfFirstEmployee =
    indexOfLastEmployee - employeesPerPage;

  const currentEmployees = filteredEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">

      {/* Header */}

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Employee Management
          </h1>

          <p className="mt-2 text-slate-500">
            Manage employees efficiently.
          </p>

        </div>

        <Button
          onClick={() => navigate("/employees/add")}
          className="rounded-xl bg-blue-600 hover:bg-blue-700"
        >
          + Add Employee
        </Button>

      </div>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        departmentFilter={departmentFilter}
        setDepartmentFilter={setDepartmentFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        totalEmployees={filteredEmployees.length}
      />

              {/* No Employees */}

      {filteredEmployees.length === 0 ? (

        <div className="rounded-2xl bg-white p-12 text-center shadow">

          <h2 className="text-2xl font-semibold text-gray-700">
            No Employees Found
          </h2>

          <p className="mt-2 text-gray-500">
            Try changing your search or filter criteria.
          </p>

        </div>

      ) : (

        <>

         

          <EmployeeTable
            employees={currentEmployees}
            deleteEmployee={deleteEmployee}
          />

          {/* Mobile & Tablet Cards */}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:hidden">

            {currentEmployees.map((employee) => (

              <EmployeeCard
                key={employee.id}
                employee={employee}
                deleteEmployee={deleteEmployee}
              />

            ))}

          </div>
                    {/* Pagination */}

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPages={totalPages}
            />
          )}

        </>

      )}

    </div>
  );
};

export default EmployeeList;