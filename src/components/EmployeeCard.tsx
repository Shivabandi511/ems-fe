import { useNavigate } from "react-router-dom";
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
    <Card className="rounded-2xl border border-gray-200 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <CardContent className="p-6">

        {/* Avatar */}
        <div className="mb-5 flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-xl font-bold text-white">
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

        {/* Employee Details */}

        <div className="space-y-3">

          <div className="flex justify-between">
            <span className="font-semibold text-gray-600">
              Email
            </span>

            <span className="text-gray-800">
              {employee.email}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold text-gray-600">
              Phone
            </span>

            <span className="text-gray-800">
              {employee.phone}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold text-gray-600">
              Department
            </span>

            <span className="text-gray-800">
              {employee.department}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-600">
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

        </div>

        {/* Buttons */}

        <div className="mt-6 flex flex-wrap gap-2">

          <Button
            className="flex-1"
            onClick={() =>
              navigate(`/employee/${employee.id}`)
            }
          >
            View
          </Button>

          {!employee.isApi && (
            <>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() =>
                  navigate(`/employees/edit/${employee.id}`)
                }
              >
                Edit
              </Button>

              <Button
                variant="destructive"
                className="flex-1"
                onClick={() => {
                  if (
                    window.confirm(
                      "Delete this employee?"
                    )
                  ) {
                    deleteEmployee(employee.id);
                  }
                }}
              >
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