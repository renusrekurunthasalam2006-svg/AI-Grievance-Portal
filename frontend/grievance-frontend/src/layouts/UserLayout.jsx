import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

function UserLayout() {
  return (
    <div className="flex min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Navbar />

        <main className="flex-1 p-6 overflow-auto bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.08),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.08),_transparent_25%)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default UserLayout;
