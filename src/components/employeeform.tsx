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
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSave = () => {
    if (!name || !email || !department || !phone) {
      alert("Please fill all fields.");
      return;
    }

    addEmployee({
      id: Date.now(),
      name,
      email,
      department,
      phone,
      designation: "Employee",
      status,
    });

    alert("Employee added successfully!");

    navigate("/employees");
  };

 return (
  <div className="px-10 py-8">
    <Card className="mx-auto max-w-6xl rounded-2xl border border-gray-200 bg-white shadow-xl">
      <CardHeader className="border-b pb-6">
        <CardTitle className="text-4xl font-bold text-gray-900">
          Add New Employee
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-8">

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">

          {/* Employee Name */}
          <div className="space-y-3">
            <Label htmlFor="name" className="text-base font-semibold">
              Employee Name
            </Label>

            <Input
              id="name"
              ref={inputRef}
              placeholder="Enter Employee Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-lg"
            />
          </div>

          {/* Email */}
          <div className="space-y-3">
            <Label htmlFor="email" className="text-base font-semibold">
              Email
            </Label>

            <Input
              id="email"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-lg"
            />
          </div>

          {/* Department */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Department
            </Label>

            <Select
              value={department}
              onValueChange={setDepartment}
            >
              <SelectTrigger className="h-12 rounded-lg w-full">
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
          </div>

          {/* Phone */}
          <div className="space-y-3">
            <Label htmlFor="phone" className="text-base font-semibold">
              Phone Number
            </Label>

            <Input
              id="phone"
              type="tel"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-12 rounded-lg"
            />
          </div>

          {/* Status */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Status
            </Label>

            <Select
              value={status}
              onValueChange={(value) =>
                setStatus(value as "Active" | "Inactive")
              }
            >
              <SelectTrigger className="h-12 rounded-lg w-full">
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

        <div className="mt-10 flex justify-end gap-4 border-t pt-6">

          <Button
            variant="outline"
            className="h-11 rounded-lg px-8"
            onClick={() => navigate("/employees")}
          >
            Cancel
          </Button>

          <Button
            className="h-11 rounded-lg bg-black px-8 text-white hover:bg-gray-800"
            onClick={handleSave}
          >
            Save Employee
          </Button>

        </div>

      </CardContent>
    </Card>
  </div>
);
}
export default EmployeeForm;