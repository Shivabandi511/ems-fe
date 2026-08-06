import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    designation: "",
    department: "",
    phone: "",
  });

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const resetForm = () => {
    setName("");
    setEmail("");
    setDesignation("");
    setDepartment("");
    setPhone("");
    setStatus("Active");

    setErrors({
      name: "",
      email: "",
      designation: "",
      department: "",
      phone: "",
    });
  };

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      designation: "",
      department: "",
      phone: "",
    };

    let isValid = true;

    if (!name.trim()) {
      newErrors.name = "Employee name is required.";
      isValid = false;
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
      isValid = false;
    }

    if (!designation.trim()) {
      newErrors.designation = "Designation is required.";
      isValid = false;
    }

    if (!department) {
      newErrors.department = "Please select a department.";
      isValid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone =
        "Phone number must start with 6–9 and contain exactly 10 digits.";
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    setLoading(true);
    setSuccessMessage("");

    setTimeout(() => {
      addEmployee({
        id: Date.now(),
        name,
        email,
        designation,
        department,
        phone,
        status,
      });

      setSuccessMessage("Employee added successfully.");

      resetForm();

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
            Add New Employee
          </CardTitle>
        </CardHeader>

        <CardContent className="pt-8">
          {successMessage && (
            <div className="mb-6 rounded-lg border border-green-300 bg-green-100 p-4 text-green-700">
              {successMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Name */}
            <div>
              <Label htmlFor="name" className="mb-2 block font-semibold">
                Employee Name <span className="text-red-500">*</span>
              </Label>

              <Input
                id="name"
                ref={inputRef}
                placeholder="Enter Employee Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11"
              />

              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="mb-2 block font-semibold">
                Email <span className="text-red-500">*</span>
              </Label>

              <Input
                id="email"
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Designation */}
            <div>
              <Label htmlFor="designation" className="mb-2 block font-semibold">
                Designation <span className="text-red-500">*</span>
              </Label>

              <Input
                id="designation"
                placeholder="Enter Designation"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="h-11"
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

              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger className="h-11 w-full">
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

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="mb-2 block font-semibold">
                Phone Number <span className="text-red-500">*</span>
              </Label>

              <Input
                id="phone"
                type="tel"
                maxLength={10}
                placeholder="Enter Phone Number"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, ""))
                }
                className="h-11"
              />

              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <Label className="mb-2 block font-semibold">Status</Label>

              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(value as "Active" | "Inactive")
                }
              >
                <SelectTrigger className="h-11 w-full">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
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
              onClick={handleSave}
              disabled={loading}
              className="w-full bg-black text-white hover:bg-gray-800 sm:w-auto"
            >
              {loading ? "Saving..." : "Save Employee"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmployeeForm;