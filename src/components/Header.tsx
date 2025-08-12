import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Header = () => {
  const location = useLocation();
  const isAdmin = location.pathname === "/admin";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo and Business Name */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            {/* House Icon Logo */}
            <div className="w-10 h-10 bg-red-800 rounded-lg flex items-center justify-center">
              <svg 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-6 h-6 text-white"
              >
                <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"/>
              </svg>
            </div>
            
            {/* Business Name */}
            <div className="hidden sm:block">
              <div className="text-lg font-bold text-red-800">HOJII DALDALAA</div>
              <div className="text-sm text-muted-foreground">GURGURTAA MANAA</div>
            </div>
          </Link>
          
          {/* Service Badge */}
          <Badge variant="outline" className="hidden md:inline-flex">
            BULCHAA DASSAALEE
          </Badge>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-4">
          <Link to="/">
            <Button variant={location.pathname === "/" ? "default" : "ghost"}>
              Home
            </Button>
          </Link>
          
          <Link to="/admin">
            <Button variant={isAdmin ? "default" : "ghost"}>
              {isAdmin ? "Admin Panel" : "Admin"}
            </Button>
          </Link>
        </nav>

        {/* Contact Info */}
        <div className="hidden lg:flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            <span>0919537500</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            <span>0909106486</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
