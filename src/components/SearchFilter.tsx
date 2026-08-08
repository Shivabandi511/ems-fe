import { Input } from "@/components/ui/input";

interface SearchFilterProps {
  search: string;
  setSearch: (value: string) => void;

  departmentFilter: string;
  setDepartmentFilter: (value: string) => void;

  statusFilter: string;
  setStatusFilter: (value: string) => void;

  totalEmployees: number;
}

const SearchFilter = ({
  search,
  setSearch,
  departmentFilter,
  setDepartmentFilter,
  statusFilter,
  setStatusFilter,
  totalEmployees,
}: SearchFilterProps) => {
  return (
    <div className="mb-8 rounded-2xl bg-white p-6 shadow">

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        {/* Search */}

        <Input
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-11"
        />

        {/* Department */}

        <select
          value={departmentFilter}
          onChange={(e) =>
            setDepartmentFilter(e.target.value)
          }
          className="h-11 rounded-lg border border-gray-300 px-4"
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
          <option value="Operations">Operations</option>
          <option value="Support">Support</option>
        </select>

        {/* Status */}

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="h-11 rounded-lg border border-gray-300 px-4"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        {/* Total */}

        <div className="flex h-11 items-center justify-center rounded-lg bg-blue-600 text-white font-semibold">

          Total Employees : {totalEmployees}

        </div>

      </div>

    </div>
  );
};

export default SearchFilter;