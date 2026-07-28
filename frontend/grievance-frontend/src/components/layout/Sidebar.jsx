import { LayoutDashboard, FileText, PlusCircle, User, Sparkles } from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/user/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "AI Grievance",
    path: "/user/ai-grievance",
    icon: Sparkles,
  },
  {
    name: "New Grievance",
    path: "/user/grievance/new",
    icon: PlusCircle,
  },
  {
    name: "My Grievances",
    path: "/user/grievances",
    icon: FileText,
  },
  {
    name: "Profile",
    path: "/user/profile",
    icon: User,
  },
];

function Sidebar() {
  return (
    <aside className="w-72 bg-slate-950 text-slate-100 border-r border-slate-900 shadow-2xl shadow-slate-950/40 flex flex-col">
      <div className="h-20 flex items-center justify-center border-b border-slate-800 px-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-sky-400/80">
            AI Grievance
          </p>
          <h2 className="text-xl font-semibold mt-2 text-white">Smart Support</h2>
        </div>
      </div>

      <nav className="flex-1 p-5 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-sky-500 text-slate-950 shadow-xl shadow-sky-500/20"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={20} />

              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
