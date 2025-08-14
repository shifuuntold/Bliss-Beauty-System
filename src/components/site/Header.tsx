import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useAdmin } from "@/hooks/useAdmin";
const Header = () => {
  const { user, signOut } = useAuth();
  const { isAdmin } = useAdmin();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link to="/" className="font-semibold text-lg tracking-tight">
          Bliss Beauty & Cosmetics
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#catalogue" className="hover:text-primary transition-colors">Catalogue</a>
          <a href="#categories" className="hover:text-primary transition-colors">Categories</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <a href="#catalogue">Browse</a>
          </Button>
          {!user ? (
            <Button asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
          ) : (
            <>
              <span className="hidden sm:inline text-sm text-muted-foreground">{user.email}</span>
              {isAdmin && (
                <Button asChild variant="outline" size="sm">
                  <Link to="/admin">Admin</Link>
                </Button>
              )}
              <Button variant="ghost" onClick={signOut}>Sign Out</Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;