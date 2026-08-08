import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Briefcase,
  Mail,
  Phone,
  User,
  BadgeCheck,
  Pencil,
  Hash,
} from "lucide-react";

import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { employees: localEmployees } = useEmployee();

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
    error,
  } = useEmployees();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <h2 className="text-2xl font-semibold text-gray-700">
          Loading Employee...
        </h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-xl bg-white p-8 shadow-lg">
          <h2 className="text-xl font-semibold text-red-600">
            {(error as Error).message}
          </h2>
        </div>
      </div>
    );
  }

  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    status: "Active" as const,
    phone: emp.phone,
    isApi: true,
  }));

  const allEmployees = [
    ...formattedApiEmployees,
    ...localEmployees,
  ];

  const employee = allEmployees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="mb-6 text-2xl font-bold text-red-600">
              Employee Not Found
            </h2>

            <Button onClick={() => navigate("/employees")}>
              Back to Employees
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl">
        <Button
          variant="outline"
          className="mb-6 gap-2"
          onClick={() => navigate("/employees")}
        >
          <ArrowLeft size={18} />
          Back
        </Button>

        <Card className="overflow-hidden rounded-3xl shadow-xl">
          {/* Header */}

          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-10 text-white">
            <div className="flex flex-col items-center gap-6 md:flex-row">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-5xl font-bold text-blue-700 shadow-lg">
                {employee.name.charAt(0).toUpperCase()}
              </div>

              <div className="text-center md:text-left">
                <h1 className="text-4xl font-bold">
                  {employee.name}
                </h1>

                <p className="mt-2 text-lg opacity-90">
                  {employee.designation}
                </p>

                <span
                  className={`mt-4 inline-block rounded-full px-4 py-2 text-sm font-semibold ${
                    employee.status === "Active"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  {employee.status}
                </span>
              </div>
            </div>
          </div>

          <CardContent className="p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border bg-gray-50 p-5">
                <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Hash size={20} />
                  Employee ID
                </div>

                <p>{employee.id}</p>
              </div>

              <div className="rounded-xl border bg-gray-50 p-5">
                <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <User size={20} />
                  Full Name
                </div>

                <p>{employee.name}</p>
              </div>

              <div className="rounded-xl border bg-gray-50 p-5">
                <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Mail size={20} />
                  Email
                </div>

                <p className="break-all">
                  {employee.email}
                </p>
              </div>

              <div className="rounded-xl border bg-gray-50 p-5">
                <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Phone size={20} />
                  Phone
                </div>

                <p>{employee.phone}</p>
              </div>

              <div className="rounded-xl border bg-gray-50 p-5">
                <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Building2 size={20} />
                  Department
                </div>

                <p>{employee.department}</p>
              </div>

              <div className="rounded-xl border bg-gray-50 p-5">
                <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Briefcase size={20} />
                  Designation
                </div>

                <p>{employee.designation}</p>
              </div>

              <div className="rounded-xl border bg-gray-50 p-5 md:col-span-2">
                <div className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <BadgeCheck size={20} />
                  Status
                </div>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    employee.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {employee.status}
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                onClick={() => navigate("/employees")}
              >
                Back
              </Button>

              {!employee.isApi && (
                <Button
                  className="gap-2"
                  onClick={() =>
                    navigate(`/employees/edit/${employee.id}`)
                  }
                >
                  <Pencil size={18} />
                  Edit Employee
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmployeeDetails;