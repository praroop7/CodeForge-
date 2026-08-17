import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, Code2, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Problems", to: "/problems" },
  { label: "Contest", to: "/contest" },
  { label: "Leaderboard", to: "/leaderboard" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMobileMenu();
    navigate("/");
  };

  const navLinkClasses = ({ isActive }) =>
    `relative text-sm font-medium transition-colors py-1.5 ${
      isActive ? "text-gold-100" : "text-zinc-400 hover:text-zinc-100"
    }`;

  const mobileNavLinkClasses = ({ isActive }) =>
    `block px-4 py-3 text-base font-medium rounded-xl transition-colors ${
      isActive
        ? "bg-gold-100/10 text-gold-100"
        : "text-zinc-300 hover:bg-charcoal-800 hover:text-zinc-50"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-charcoal-950/85 backdrop-blur-xl border-b border-charcoal-700">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2 shrink-0"
          >
            <Code2 className="h-6 w-6 text-gold-100" />
            <span className="text-xl font-bold tracking-tight">
              <span className="text-zinc-50">Code</span>
              <span className="text-gold-100">Forge</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={navLinkClasses}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-zinc-50 transition-colors px-3 py-2"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  {user?.user_metadata?.name || user?.email}
                </Link>
                <Link
                  to="/progress"
                  className="text-sm font-medium text-zinc-300 hover:text-zinc-50 transition-colors px-3 py-2"
                >
                  Progress
                </Link>
                <Link
                  to="/notes"
                  className="text-sm font-medium text-zinc-300 hover:text-zinc-50 transition-colors px-3 py-2"
                >
                  Notes
                </Link>
                <Link
                  to="/revision"
                  className="text-sm font-medium text-zinc-300 hover:text-zinc-50 transition-colors px-3 py-2"
                >
                  Revision
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold border border-charcoal-600 hover:border-charcoal-500 text-zinc-200 hover:text-zinc-50 rounded-xl px-4 py-2 transition-all hover:bg-charcoal-800"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-zinc-300 hover:text-zinc-50 transition-colors px-3 py-2"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-semibold bg-gold-100 hover:bg-gold-50 hover:shadow-glow text-charcoal-950 rounded-xl px-4 py-2 transition-all duration-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-zinc-300 hover:text-zinc-50 hover:bg-charcoal-800 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="border-t border-charcoal-700 px-4 py-3 space-y-1 bg-charcoal-950/95">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMobileMenu}
              className={mobileNavLinkClasses}
            >
              {link.label}
            </NavLink>
          ))}

          <div className="pt-3 mt-3 border-t border-charcoal-700 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={closeMobileMenu}
                  className="text-center text-sm font-medium text-zinc-300 hover:text-zinc-50 border border-charcoal-600 rounded-xl px-4 py-2.5 transition-colors"
                >
                  {user?.user_metadata?.name || user?.email}'s Dashboard
                </Link>
                <Link
                  to="/progress"
                  onClick={closeMobileMenu}
                  className="text-center text-sm font-medium text-zinc-300 hover:text-zinc-50 border border-charcoal-600 rounded-xl px-4 py-2.5 transition-colors"
                >
                  My Progress
                </Link>
                <Link
                  to="/notes"
                  onClick={closeMobileMenu}
                  className="text-center text-sm font-medium text-zinc-300 hover:text-zinc-50 border border-charcoal-600 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Notes
                </Link>
                <Link
                  to="/revision"
                  onClick={closeMobileMenu}
                  className="text-center text-sm font-medium text-zinc-300 hover:text-zinc-50 border border-charcoal-600 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Revision
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-center text-sm font-semibold bg-gold-100 hover:bg-gold-50 text-charcoal-950 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="text-center text-sm font-medium text-zinc-300 hover:text-zinc-50 border border-charcoal-600 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="text-center text-sm font-semibold bg-gold-100 hover:bg-gold-50 text-charcoal-950 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}