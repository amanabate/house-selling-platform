import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="font-semibold text-lg">
          Sell House
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:underline ${isActive ? "text-primary" : "text-foreground"}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `hover:underline ${isActive ? "text-primary" : "text-foreground"}`
            }
          >
            Admin
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Header;
