import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Employees from "./components/Employees";
import Departments from "./components/Departments";
import Reports from "./components/Reports";

function App() {
  const [page, setPage] = useState("dashboard");

  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "John",
      department: "IT",
      email: "john@gmail.com",
      status: "Active",
    },
  ]);

  return (
    <div className="app">
      <Header />

      <div className="layout">
        <Sidebar setPage={setPage} />

        <div className="content">
          {page === "dashboard" && (
            <Dashboard
              employees={employees}
              setPage={setPage}
            />
          )}

          {page === "employees" && (
            <Employees
              employees={employees}
              setEmployees={setEmployees}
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