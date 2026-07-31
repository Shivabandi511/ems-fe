import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import EmployeeForm from "./components/Employeeform";
import LeaveForm from "./components/LeaveForm";

import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeEdit from "./pages/EmployeeEdit";
import LeaveManagement from "./pages/LeaveManagement";
import Payroll from "./pages/Payroll";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />

        <Route path="employees" element={<EmployeeList />} />
        <Route path="employees/add" element={<EmployeeForm />} />
        <Route path="employees/edit/:id" element={<EmployeeEdit />} />

        <Route path="employee/:id" element={<EmployeeDetails />} />

        <Route path="leave-management" element={<LeaveManagement />} />
        <Route path="leave/apply" element={<LeaveForm />} />

        <Route path="payroll" element={<Payroll />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;