import { useTheme } from "../context/ThemeContext";
import { Heart, Sun, Moon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation(); // 👈 added

  const navItems = [
    { name: "Foundations", path: "/" },
    { name: "Medicines & Devices", path: "/medicines" },
    { name: "Learning Hub", path: "/learning" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 
      backdrop-blur-md 
      bg-white/60 dark:bg-white/5 
      border-b border-white/20 dark:border-white/10
      shadow-sm transition-all duration-300">

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Heart className="text-teal-500" size={22} />
          <h1 className="text-lg font-semibold text-teal-600 dark:text-teal-400">
            HealthEdu
          </h1>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`text-sm font-medium transition-all duration-200 ${
                location.pathname === item.path
                  ? "text-teal-500"
                  : "text-gray-700 dark:text-gray-300 hover:text-teal-500"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="text-gray-700 dark:text-gray-300 hover:text-teal-500 transition"
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
