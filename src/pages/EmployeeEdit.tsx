import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useEmployee } from "../context/EmployeeContext";
import { useEmployees } from "../hooks/useEmployees";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EmployeeEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    employees: localEmployees,
    updateEmployee,
  } = useEmployee();

  const {
    data: apiEmployees = [],
    isLoading,
    isError,
    error,
  } = useEmployees();

  const formattedApiEmployees = apiEmployees.map((emp) => ({
    id: emp.id,
    name: emp.name,
    email: emp.email,
    department: emp.company.name,
    designation: "Employee",
    phone: emp.phone,
    status: "Active" as const,
    isApi: true,
  }));

  const allEmployees = [
    ...formattedApiEmployees,
    ...localEmployees,
  ];

  const employee = allEmployees.find(
    (emp) => emp.id === Number(id)
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<
    "Active" | "Inactive"
  >("Active");

  const [loading, setLoading] = useState(false);

  const [successMessage, setSuccessMessage] =
    useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    designation: "",
    department: "",
    phone: "",
  });

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setDesignation(employee.designation);
      setDepartment(employee.department);
      setPhone(employee.phone);
      setStatus(employee.status);
    }
  }, [employee]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h2 className="text-2xl font-semibold">
          Loading Employee...
        </h2>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h2 className="text-xl text-red-600">
          {(error as Error).message}
        </h2>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="mb-5 text-2xl font-bold">
              Employee Not Found
            </h2>

            <Button
              onClick={() =>
                navigate("/employees")
              }
            >
              Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const validate = () => {
    const newErrors = {
      name: "",
      email: "",
      designation: "",
      department: "",
      phone: "",
    };

    let valid = true;

    if (!name.trim()) {
      newErrors.name =
        "Employee name is required";
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email =
        "Email is required";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email =
        "Enter a valid email address";
      valid = false;
    }

    if (!designation.trim()) {
      newErrors.designation =
        "Designation is required";
      valid = false;
    }

    if (!department) {
      newErrors.department =
        "Select department";
      valid = false;
    }

    if (!phone.trim()) {
      newErrors.phone =
        "Phone number is required";
      valid = false;
    } else if (
      !/^[6-9]\d{9}$/.test(phone)
    ) {
      newErrors.phone =
        "Phone must start with 6-9 and contain exactly 10 digits";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleUpdate = () => {
    if (!validate()) return;

    setLoading(true);
    setSuccessMessage("");

    setTimeout(() => {
      updateEmployee({
        ...employee,
        name,
        email,
        designation,
        department,
        phone,
        status,
      });

      setSuccessMessage(
        "Employee updated successfully."
      );

      setLoading(false);

      setTimeout(() => {
        navigate("/employees");
      }, 1000);
    }, 800);
  };
    return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6 lg:px-10">
      <Card className="mx-auto max-w-6xl rounded-2xl shadow-xl">
        <CardHeader className="border-b">
          <CardTitle className="text-3xl font-bold text-gray-800">
            Edit Employee
          </CardTitle>
        </CardHeader>

        <CardContent className="pt-8">
          {successMessage && (
            <div className="mb-6 rounded-lg border border-green-300 bg-green-100 p-4 text-green-700">
              {successMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Employee Name */}
            <div>
              <Label className="mb-2 block font-semibold">
                Employee Name <span className="text-red-500">*</span>
              </Label>

              <Input
                value={name}
                placeholder="Enter Employee Name"
                onChange={(e) => setName(e.target.value)}
              />

              {errors.name && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <Label className="mb-2 block font-semibold">
                Email <span className="text-red-500">*</span>
              </Label>

              <Input
                type="email"
                value={email}
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Designation */}
            <div>
              <Label className="mb-2 block font-semibold">
                Designation <span className="text-red-500">*</span>
              </Label>

              <Input
                value={designation}
                placeholder="Enter Designation"
                onChange={(e) => setDesignation(e.target.value)}
              />

              {errors.designation && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.designation}
                </p>
              )}
            </div>

            {/* Department */}
            <div>
              <Label className="mb-2 block font-semibold">
                Department <span className="text-red-500">*</span>
              </Label>

              <Select
                value={department}
                onValueChange={setDepartment}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                  <SelectItem value="Operations">
                    Operations
                  </SelectItem>
                  <SelectItem value="Support">
                    Support
                  </SelectItem>
                </SelectContent>
              </Select>

              {errors.department && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.department}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <Label className="mb-2 block font-semibold">
                Phone Number <span className="text-red-500">*</span>
              </Label>

              <Input
                type="tel"
                maxLength={10}
                value={phone}
                placeholder="Enter Phone Number"
                onChange={(e) =>
                  setPhone(
                    e.target.value.replace(/\D/g, "")
                  )
                }
              />

              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Status */}
            <div>
              <Label className="mb-2 block font-semibold">
                Status
              </Label>

              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(
                    value as "Active" | "Inactive"
                  )
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Active">
                    Active
                  </SelectItem>

                  <SelectItem value="Inactive">
                    Inactive
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
                    <div className="mt-10 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:justify-end">
            <Button
              variant="outline"
              onClick={() => navigate("/employees")}
              disabled={loading}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              onClick={handleUpdate}
              disabled={loading}
              className="w-full bg-black text-white hover:bg-gray-800 sm:w-auto"
            >
              {loading ? "Updating..." : "Update Employee"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmployeeEdit;