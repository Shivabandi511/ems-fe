import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Wallet,
  Bell,
} from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">EMS</h2>

      <nav>
        <NavLink to="/" className="nav-link">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/employees" className="nav-link">
          <Users size={20} />
          <span>Employees</span>
        </NavLink>

        <NavLink to="/leave-management" className="nav-link">
          <CalendarDays size={20} />
          <span>Leave Management</span>
        </NavLink>

        <NavLink to="/payroll" className="nav-link">
          <Wallet size={20} />
          <span>Payroll</span>
        </NavLink>

        <NavLink to="/notifications" className="nav-link">
          <Bell size={20} />
          <span>Notifications</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;