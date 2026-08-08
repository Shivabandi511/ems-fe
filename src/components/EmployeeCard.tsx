import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Mail,
  Phone,
  Building2,
  Briefcase,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
  status: "Active" | "Inactive";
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
    <Card className="overflow-hidden rounded-2xl border-0 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">

      {/* Header */}

      <div className="bg-blue-600 p-6 text-white">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl font-bold text-blue-600">

            {employee.name.charAt(0).toUpperCase()}

          </div>

          <div>

            <h2 className="text-xl font-bold">
              {employee.name}
            </h2>

            <p className="text-blue-100">
              {employee.designation}
            </p>

          </div>

        </div>

      </div>

      <CardContent className="space-y-4 p-6">

        <div className="flex items-center gap-3">

          <Mail size={18} className="text-blue-600" />

          <span className="text-sm">
            {employee.email}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Phone size={18} className="text-blue-600" />

          <span>{employee.phone}</span>

        </div>

        <div className="flex items-center gap-3">

          <Building2
            size={18}
            className="text-blue-600"
          />

          <span>{employee.department}</span>

        </div>

        <div className="flex items-center gap-3">

          <Briefcase
            size={18}
            className="text-blue-600"
          />

          <span>{employee.designation}</span>

        </div>

        <div className="flex items-center justify-between">

          <span className="font-medium">
            Status
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              employee.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {employee.status}
          </span>

        </div>

        <div className="grid grid-cols-3 gap-2 pt-4">

          <Button
            size="sm"
            onClick={() =>
              navigate(`/employee/${employee.id}`)
            }
          >
            <Eye size={16} />
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              navigate(`/employees/edit/${employee.id}`)
            }
          >
            <Pencil size={16} />
          </Button>

          <Button
            size="sm"
            variant="destructive"
            onClick={() =>
              deleteEmployee(employee.id)
            }
          >
            <Trash2 size={16} />
          </Button>

        </div>

      </CardContent>

    </Card>
  );
};

export default EmployeeCard;