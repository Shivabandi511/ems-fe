import api from "./axios";

export interface EmployeeApi {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

export interface EmployeeRequest {
  name: string;
  email: string;
  department: string;
  phone: string;
  designation: string;
  status: "Active" | "Inactive";
}

// GET Employees
export const fetchEmployees = async (): Promise<EmployeeApi[]> => {
  const response = await api.get("/users");
  return response.data;
};

// POST Employee
export const createEmployee = async (
  employee: EmployeeRequest
) => {
  const response = await api.post("/users", employee);
  return response.data;
};

// PUT Employee
export const updateEmployee = async (
  id: number,
  employee: EmployeeRequest
) => {
  const response = await api.put(`/users/${id}`, employee);
  return response.data;
};

// DELETE Employee
export const deleteEmployee = async (id: number) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};