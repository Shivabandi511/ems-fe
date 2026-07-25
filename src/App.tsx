import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Employees from "./components/Employees";
import Departments from "./components/Departments";
import Reports from "./components/Reports";

function App() {
  const [page, setPage] = useState("dashboard");

  // Employee Data
  const [employees, setEmployees] = useState<any[]>([]);

  // Search & Filters
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Load Sample Data
  useEffect(() => {
    const sampleEmployees = [
      {
        id: 1,
        name: "John",
        department: "IT",
        designation: "Software Engineer",
        phone: "9876543210",
        email: "john@gmail.com",
        status: "Active",
      },
      {
        id: 2,
        name: "Rahul",
        department: "HR",
        designation: "HR Executive",
        phone: "9876543211",
        email: "rahul@gmail.com",
        status: "Inactive",
      },
      {
        id: 3,
        name: "Priya",
        department: "Finance",
        designation: "Accountant",
        phone: "9876543212",
        email: "priya@gmail.com",
        status: "Active",
      },
    ];

    setEmployees(sampleEmployees);
  }, []);

  return (
    <div className="app">

      <Header />

      <div className="layout">

        <Sidebar
          setPage={setPage}
          activePage={page}
        />

        <div className="content">

          {page === "dashboard" && (
            <Dashboard
  employees={employees}
  setPage={setPage}
  search={search}
  setSearch={setSearch}
  departmentFilter={departmentFilter}
  setDepartmentFilter={setDepartmentFilter}
  statusFilter={statusFilter}
  setStatusFilter={setStatusFilter}
/>
          )}

          {page === "employees" && (
            <Employees
              employees={employees}
              setEmployees={setEmployees}
              search={search}
              setSearch={setSearch}
              departmentFilter={departmentFilter}
              setDepartmentFilter={setDepartmentFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />
          )}

          {page === "departments" && <Departments />}

          {page === "reports" && <Reports />}

        </div>

      </div>

    </div>
  );
}

export default App;