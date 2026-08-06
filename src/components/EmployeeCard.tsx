import { useNavigate } from "react-router-dom";
import {
  Mail,
  Phone,
  Building2,
  BadgeCheck,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
  status: "Active" | "Inactive";
  isApi?: boolean;
};

interface EmployeeCardProps {
  employee: Employee;
  deleteEmployee: (id: number) => void;
}

const EmployeeCard = ({
  employee,
  deleteEmployee,
}: EmployeeCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <CardContent className="p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-2xl font-bold text-white shadow-lg">
              {employee.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {employee.name}
              </h2>

              <p className="text-sm text-gray-500">
                {employee.designation}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
            #{employee.id}
          </span>
        </div>

        {/* Details */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-gray-700">
            <Mail size={18} className="text-blue-600" />
            <span className="break-all">{employee.email}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Phone size={18} className="text-green-600" />
            <span>{employee.phone}</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Building2 size={18} className="text-orange-600" />
            <span>{employee.department}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-600">
              Status
            </span>

            <span
              className={`rounded-full px-4 py-1 text-sm font-semibold ${
                employee.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {employee.status}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Button
            onClick={() =>
              navigate(`/employee/${employee.id}`)
            }
            className="gap-2"
          >
            <Eye size={16} />
            View
          </Button>

          {!employee.isApi && (
            <>
              <Button
                variant="outline"
                className="gap-2"
                onClick={() =>
                  navigate(`/employees/edit/${employee.id}`)
                }
              >
                <Pencil size={16} />
                Edit
              </Button>

              <Button
                variant="destructive"
                className="gap-2"
                onClick={() => {
                  if (
                    window.confirm(
                      `Delete ${employee.name}?`
                    )
                  ) {
                    deleteEmployee(employee.id);
                  }
                }}
              >
                <Trash2 size={16} />
                Delete
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default EmployeeCard;