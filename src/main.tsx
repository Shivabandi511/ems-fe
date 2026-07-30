import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { EmployeeProvider } from "./context/EmployeeContext";
import { LeaveProvider } from "./context/LeaveContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <EmployeeProvider>
  <LeaveProvider>
    <App />
  </LeaveProvider>
</EmployeeProvider>
    </BrowserRouter>
  </React.StrictMode>
  
);