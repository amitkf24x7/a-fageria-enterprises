import {
  LayoutDashboard,
  Users,
  ClipboardList,
  FolderKanban,
  UserCog,
  FileText,
  Settings,
  Zap,
  LogOut
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { name: "Overview", icon: LayoutDashboard, path: "/admin" },
  { name: "Customers", icon: Users, path: "/admin?view=customers" },
  { name: "Service Requests", icon: ClipboardList, path: "/admin?view=requests" },
  { name: "Projects", icon: FolderKanban, path: "/admin?view=projects" },
  { name: "Employees", icon: UserCog, path: "/admin?view=employees" },
  { name: "Quotations", icon: FileText, path: "/admin?view=quotations" },
  { name: "Settings", icon: Settings, path: "/admin?view=settings" }
];

const AdminSidebar = () => {
  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <Zap fill="currentColor" />
        <span>VOLTEX <small>ADMIN PANEL</small></span>
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <nav>
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="admin-user">
          <div className="avatar">AD</div>
          <div>
            <strong>Administrator</strong>
            <small>Super Admin</small>
          </div>
        </div>

        <a href="/" className="sidebar-link">
          <LogOut size={19} />
          Back to Website
        </a>
      </div>
    </aside>
  );
};

export default AdminSidebar;