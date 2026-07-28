import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

function Navbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <header className="h-20 bg-slate-900/95 border-b border-slate-800 backdrop-blur-xl flex items-center justify-between px-6 shadow-sm shadow-slate-950/20">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-sky-400/80">Welcome back</p>
        <h2 className="font-semibold text-xl text-white">{user?.full_name || "User"}</h2>
        <p className="text-sm text-slate-400">{user?.email}</p>
      </div>

      <button
        onClick={handleLogout}
        className="rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:scale-[1.01]"
      >
        Logout
      </button>
    </header>
  );
}

export default Navbar;
