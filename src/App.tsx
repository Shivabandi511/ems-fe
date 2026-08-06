import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeEdit from "./pages/EmployeeEdit";
import LeaveManagement from "./pages/LeaveManagement";
import Payroll from "./pages/Payroll";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";

import EmployeeForm from "./components/EmployeeForm";
import LeaveForm from "./components/LeaveForm";

function App() {
  return (
    <Routes>
      {/* Main Layout */}
      <Route path="/" element={<MainLayout />}>
        {/* Dashboard */}
        <Route index element={<Dashboard />} />

        {/* Employee Module */}
        <Route path="employees" element={<EmployeeList />} />
        <Route path="employees/add" element={<EmployeeForm />} />
        <Route path="employees/edit/:id" element={<EmployeeEdit />} />
        <Route path="employee/:id" element={<EmployeeDetails />} />

        {/* Leave Module */}
        <Route path="leave-management" element={<LeaveManagement />} />
        <Route path="leave/apply" element={<LeaveForm />} />

        {/* Payroll */}
        <Route path="payroll" element={<Payroll />} />

        {/* Notifications */}
        <Route path="notifications" element={<Notifications />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;