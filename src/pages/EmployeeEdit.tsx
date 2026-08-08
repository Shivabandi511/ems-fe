import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";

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

  const { employees, updateEmployee } = useEmployee();

  const inputRef = useRef<HTMLInputElement>(null);

  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] =
    useState<"Active" | "Inactive">("Active");

  const [loading, setLoading] = useState(false);

  const [successMessage, setSuccessMessage] =
    useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    phone: "",
  });

  useEffect(() => {
    inputRef.current?.focus();

    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setDepartment(employee.department);
      setDesignation(employee.designation);
      setPhone(employee.phone);
      setStatus(employee.status);
    }
  }, [employee]);

  const validate = () => {
    const newErrors = {
      name: "",
      email: "",
      department: "",
      designation: "",
      phone: "",
    };

    let valid = true;

    if (!name.trim()) {
      newErrors.name =
        "Employee Name is required.";
      valid = false;
    } else if (name.length < 3) {
      newErrors.name =
        "Minimum 3 characters required.";
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Invalid email.";
      valid = false;
    }

    if (!department) {
      newErrors.department =
        "Department is required.";
      valid = false;
    }

    if (!designation.trim()) {
      newErrors.designation =
        "Designation is required.";
      valid = false;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone =
        "Phone must start with 6-9 and contain exactly 10 digits.";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };
    const handleUpdate = () => {
    if (!employee) return;

    if (!validate()) return;

    setLoading(true);

    try {
      updateEmployee({
        ...employee,
        name: name.trim(),
        email: email.trim(),
        department,
        designation: designation.trim(),
        phone,
        status,
      });

      setSuccessMessage("Employee updated successfully.");

      setTimeout(() => {
        navigate("/employees");
      }, 1000);
    } catch (error) {
      console.error(error);
      alert("Failed to update employee.");
    } finally {
      setLoading(false);
    }
  };

  if (!employee) {
    return (
      <div className="flex h-screen items-center justify-center">
        <h2 className="text-2xl font-bold text-red-600">
          Employee Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">

      <Card className="mx-auto max-w-5xl rounded-2xl shadow-xl">

        <CardHeader className="border-b">

          <CardTitle className="text-3xl font-bold">
            Edit Employee
          </CardTitle>

          <p className="mt-2 text-gray-500">
            Update employee information.
          </p>

        </CardHeader>

        <CardContent className="p-8">

          {successMessage && (
            <div className="mb-6 rounded-lg border border-green-300 bg-green-100 p-4 text-green-700">
              {successMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                      {/* Employee Name */}

            <div>
              <Label htmlFor="name" className="mb-2 block font-medium">
                Employee Name <span className="text-red-500">*</span>
              </Label>

              <Input
                id="name"
                ref={inputRef}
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
              <Label htmlFor="email" className="mb-2 block font-medium">
                Email <span className="text-red-500">*</span>
              </Label>

              <Input
                id="email"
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

            {/* Department */}

            <div>
              <Label className="mb-2 block font-medium">
                Department <span className="text-red-500">*</span>
              </Label>

              <Select
                value={department}
                onValueChange={setDepartment}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                  <SelectItem value="Support">Support</SelectItem>
                </SelectContent>
              </Select>

              {errors.department && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.department}
                </p>
              )}
            </div>

            {/* Designation */}

            <div>
              <Label
                htmlFor="designation"
                className="mb-2 block font-medium"
              >
                Designation <span className="text-red-500">*</span>
              </Label>

              <Input
                id="designation"
                value={designation}
                placeholder="Enter Designation"
                onChange={(e) =>
                  setDesignation(e.target.value)
                }
              />

              {errors.designation && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.designation}
                </p>
              )}
            </div>

            {/* Phone */}

            <div>
              <Label htmlFor="phone" className="mb-2 block font-medium">
                Mobile Number <span className="text-red-500">*</span>
              </Label>

              <Input
                id="phone"
                type="tel"
                maxLength={10}
                value={phone}
                placeholder="9876543210"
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
              <Label className="mb-2 block font-medium">
                Status
              </Label>

              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(value as "Active" | "Inactive")
                }
              >
                <SelectTrigger>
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
                    {/* Buttons */}

          <div className="mt-10 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:justify-end">

            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => navigate("/employees")}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="button"
              className="w-full bg-blue-600 hover:bg-blue-700 sm:w-auto"
              onClick={handleUpdate}
              disabled={loading}
            >
              {loading ? "Updating Employee..." : "Update Employee"}
            </Button>

          </div>

        </CardContent>

      </Card>

    </div>
  );
};

export default EmployeeEdit;