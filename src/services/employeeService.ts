import type { Employee } from "../types/Employee";

const STORAGE_KEY = "employees";

const defaultEmployees: Employee[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    department: "IT",
    designation: "Frontend Developer",
    phone: "9876543210",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Reddy",
    email: "priya@example.com",
    department: "HR",
    designation: "HR Manager",
    phone: "9876543211",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@example.com",
    department: "Finance",
    designation: "Accountant",
    phone: "9876543212",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sneha Patel",
    email: "sneha@example.com",
    department: "Marketing",
    designation: "Marketing Executive",
    phone: "9876543213",
    status: "Active",
  },
  {
    id: 5,
    name: "Arjun Rao",
    email: "arjun@example.com",
    department: "Sales",
    designation: "Sales Executive",
    phone: "9876543214",
    status: "Active",
  },
  {
    id: 6,
    name: "Kiran Kumar",
    email: "kiran@example.com",
    department: "Operations",
    designation: "Operations Manager",
    phone: "9876543215",
    status: "Inactive",
  },
  {
    id: 7,
    name: "Divya Singh",
    email: "divya@example.com",
    department: "Support",
    designation: "Support Engineer",
    phone: "9876543216",
    status: "Active",
  },
  {
    id: 8,
    name: "Vikram Reddy",
    email: "vikram@example.com",
    department: "IT",
    designation: "Backend Developer",
    phone: "9876543217",
    status: "Active",
  },
  {
    id: 9,
    name: "Anjali Gupta",
    email: "anjali@example.com",
    department: "HR",
    designation: "Recruiter",
    phone: "9876543218",
    status: "Inactive",
  },
  {
    id: 10,
    name: "Rohan Verma",
    email: "rohan@example.com",
    department: "Finance",
    designation: "Financial Analyst",
    phone: "9876543219",
    status: "Active",
  },
];

class EmployeeService {
  initializeEmployees() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaultEmployees)
      );
    }
  }

  getEmployees(): Employee[] {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
  }

  addEmployee(employee: Employee) {
    const employees = this.getEmployees();

    employees.push(employee);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(employees)
    );
  }

  updateEmployee(updatedEmployee: Employee) {
    const employees = this.getEmployees().map((emp) =>
      emp.id === updatedEmployee.id
        ? updatedEmployee
        : emp
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(employees)
    );
  }

  deleteEmployee(id: number) {
    const employees = this.getEmployees().filter(
      (emp) => emp.id !== id
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(employees)
    );
  }
}

export default new EmployeeService();