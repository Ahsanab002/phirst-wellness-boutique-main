import { NavLink } from "react-router-dom";
import { ChartBar, Users, ShoppingBag, List } from "lucide-react";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: <ChartBar className="w-5 h-5" /> },
  { to: "/admin/orders", label: "Orders", icon: <List className="w-5 h-5" /> },
  { to: "/admin/users", label: "Users", icon: <Users className="w-5 h-5" /> },
  { to: "/admin/products", label: "Products", icon: <ShoppingBag className="w-5 h-5" /> },
];

function AdminSidebar() {
  return (
    <aside className="w-64 bg-white border-r flex flex-col min-h-screen">
      <div className="h-16 flex items-center justify-center font-bold text-2xl text-orange-600 border-b">
        Admin Panel
      </div>
      <nav className="flex-1 py-6">
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center px-6 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-orange-100 text-orange-700 font-semibold"
                      : "text-gray-700 hover:bg-orange-50"
                  }`
                }
              >
                {link.icon}
                <span className="ml-3">{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default AdminSidebar;
