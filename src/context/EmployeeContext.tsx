import React, { createContext, useContext, useState } from "react";
import type { Employee } from "../types/Employee";
import EmployeeService from "../services/employeeService";

interface EmployeeContextType {
  employees: Employee[];
  addEmployee: (employee: Employee) => void;
  updateEmployee: (employee: Employee) => void;
  deleteEmployee: (id: number) => void;
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(
  undefined
);

export const EmployeeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [employees, setEmployees] = useState<Employee[]>(
    EmployeeService.getEmployees()
  );

  const addEmployee = (employee: Employee) => {
    EmployeeService.addEmployee(employee);
    setEmployees(EmployeeService.getEmployees());
  };

  const updateEmployee = (employee: Employee) => {
    EmployeeService.updateEmployee(employee);
    setEmployees(EmployeeService.getEmployees());
  };

  const deleteEmployee = (id: number) => {
    if (window.confirm("Delete this employee?")) {
      EmployeeService.deleteEmployee(id);
      setEmployees(EmployeeService.getEmployees());
    }
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployee = () => {
  const context = useContext(EmployeeContext);

  if (!context) {
    throw new Error(
      "useEmployee must be used inside EmployeeProvider"
    );
  }

  return context;
};