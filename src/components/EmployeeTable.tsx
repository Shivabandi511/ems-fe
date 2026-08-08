import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
  status: "Active" | "Inactive";
}

interface EmployeeTableProps {
  employees: Employee[];
  deleteEmployee: (id: number) => void;
}

const EmployeeTable = ({
  employees,
  deleteEmployee,
}: EmployeeTableProps) => {
  const navigate = useNavigate();

  return (
    <div className="hidden lg:block overflow-hidden rounded-2xl bg-white shadow-lg">

      <table className="min-w-full">

        {/* Table Header */}

        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="px-4 py-4 text-left">ID</th>

            <th className="px-4 py-4 text-left">
              Employee
            </th>

            <th className="px-4 py-4 text-left">
              Department
            </th>

            <th className="px-4 py-4 text-left">
              Designation
            </th>

            <th className="px-4 py-4 text-left">
              Phone
            </th>

            <th className="px-4 py-4 text-center">
              Status
            </th>

            <th className="px-4 py-4 text-center">
              Actions
            </th>

          </tr>

        </thead>

        {/* Table Body */}

        <tbody>

          {employees.map((employee) => (

            <tr
              key={employee.id}
              className="border-b hover:bg-slate-50"
            >

              <td className="px-4 py-4">
                {employee.id}
              </td>

              <td className="px-4 py-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">

                    {employee.name.charAt(0)}

                  </div>

                  <div>

                    <p className="font-semibold">
                      {employee.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {employee.email}
                    </p>

                  </div>

                </div>

              </td>

              <td className="px-4 py-4">
                {employee.department}
              </td>

              <td className="px-4 py-4">
                {employee.designation}
              </td>

              <td className="px-4 py-4">
                {employee.phone}
              </td>

              <td className="px-4 py-4 text-center">

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    employee.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {employee.status}
                </span>

              </td>

              <td className="px-4 py-4">

                <div className="flex justify-center gap-2">

                  <Button
                    size="sm"
                    onClick={() =>
                      navigate(`/employee/${employee.id}`)
                    }
                  >
                    View
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      navigate(
                        `/employees/edit/${employee.id}`
                      )
                    }
                  >
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() =>
                      deleteEmployee(employee.id)
                    }
                  >
                    Delete
                  </Button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default EmployeeTable;