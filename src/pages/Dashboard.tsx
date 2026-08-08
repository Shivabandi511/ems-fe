import { useEmployee } from "../context/EmployeeContext";
import { useEffect } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Building2,
} from "lucide-react";

const Dashboard = () => {
  useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {
      console.log("API Response:", data);
    })
    .catch((err) => console.error(err));
}, []);
  const { employees } = useEmployee();

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
  ).length;

  const departments = Array.from(
    new Set(employees.map((emp) => emp.department))
  );

  const departmentData = departments.map((department) => ({
    department,
    count: employees.filter(
      (emp) => emp.department === department
    ).length,
  }));

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Heading */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
         
        </p>

      </div>

      {/* Cards */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {/* Total Employees */}

        <div className="rounded-xl bg-white p-6 shadow">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">
                Total Employees
              </p>

              <h2 className="mt-2 text-4xl font-bold text-blue-600">
                {totalEmployees}
              </h2>

            </div>

            <Users
              size={45}
              className="text-blue-600"
            />

          </div>

        </div>

        {/* Active */}

        <div className="rounded-xl bg-white p-6 shadow">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">
                Active Employees
              </p>

              <h2 className="mt-2 text-4xl font-bold text-green-600">
                {activeEmployees}
              </h2>

            </div>

            <UserCheck
              size={45}
              className="text-green-600"
            />

          </div>

        </div>

        {/* Inactive */}

        <div className="rounded-xl bg-white p-6 shadow">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">
                Inactive Employees
              </p>

              <h2 className="mt-2 text-4xl font-bold text-red-600">
                {inactiveEmployees}
              </h2>

            </div>

            <UserX
              size={45}
              className="text-red-600"
            />

          </div>

        </div>

        {/* Departments */}

        <div className="rounded-xl bg-white p-6 shadow">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">
                Departments
              </p>

              <h2 className="mt-2 text-4xl font-bold text-purple-600">
                {departments.length}
              </h2>

            </div>

            <Building2
              size={45}
              className="text-purple-600"
            />

          </div>

        </div>

      </div>

      {/* Department Table */}

      <div className="mt-8 rounded-xl bg-white p-6 shadow">

        <h2 className="mb-5 text-2xl font-bold">
          Department Summary
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b bg-slate-100">

                <th className="p-3 text-left">
                  Department
                </th>

                <th className="p-3 text-right">
                  Employees
                </th>

              </tr>

            </thead>

            <tbody>

              {departmentData.map((dept) => (

                <tr
                  key={dept.department}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-3">
                    {dept.department}
                  </td>

                  <td className="p-3 text-right font-semibold">
                    {dept.count}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;