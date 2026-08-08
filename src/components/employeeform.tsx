import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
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

const EmployeeForm = () => {
  const navigate = useNavigate();
  const { addEmployee } = useEmployee();

  const inputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    phone: "",
  });

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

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
      newErrors.name = "Employee Name is required.";
      valid = false;
    } else if (name.trim().length < 3) {
      newErrors.name =
        "Employee Name must contain at least 3 characters.";
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Enter a valid email.";
      valid = false;
    }

    if (!department) {
      newErrors.department = "Select Department.";
      valid = false;
    }

    if (!designation.trim()) {
      newErrors.designation = "Designation is required.";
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
    const handleSave = () => {
    if (!validate()) return;

    setLoading(true);

    try {
      const newEmployee = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        department,
        designation: designation.trim(),
        phone,
        status,
      };

      addEmployee(newEmployee);

      setSuccessMessage("Employee added successfully.");

      // Clear Form
      setName("");
      setEmail("");
      setDepartment("");
      setDesignation("");
      setPhone("");
      setStatus("Active");

      setErrors({
        name: "",
        email: "",
        department: "",
        designation: "",
        phone: "",
      });

      setTimeout(() => {
        navigate("/employees");
      }, 1000);

    } catch (error) {
      console.error(error);
      alert("Unable to save employee.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">

      <Card className="mx-auto max-w-5xl rounded-2xl shadow-xl">

        <CardHeader className="border-b">

          <CardTitle className="text-3xl font-bold">
            Add Employee
          </CardTitle>

          <p className="mt-2 text-gray-500">
            Enter employee information below.
          </p>

        </CardHeader>

        <CardContent className="p-8">
                  {successMessage && (
            <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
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
                placeholder="Enter Employee Name"
                value={name}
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
                placeholder="Enter Email"
                value={email}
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
              <Label htmlFor="designation" className="mb-2 block font-medium">
                Designation <span className="text-red-500">*</span>
              </Label>

              <Input
                id="designation"
                placeholder="Enter Designation"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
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
                placeholder="9876543210"
                value={phone}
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
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "Saving Employee..." : "Save Employee"}
            </Button>

          </div>

        </CardContent>

      </Card>

    </div>
  );
};

export default EmployeeForm;