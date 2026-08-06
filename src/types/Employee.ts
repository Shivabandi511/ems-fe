export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  phone: string;
  designation: string;
  status: "Active" | "Inactive";
}
