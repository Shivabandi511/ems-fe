import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";

import App from "./App";
import { EmployeeProvider } from "./context/EmployeeContext";
import { LeaveProvider } from "./context/LeaveContext";
import EmployeeService from "./services/employeeService";
const queryClient = new QueryClient();
EmployeeService.initializeEmployees();
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <EmployeeProvider>
        <LeaveProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </LeaveProvider>
      </EmployeeProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
