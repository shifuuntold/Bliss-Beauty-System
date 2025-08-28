import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useAdmin } from "@/hooks/useAdmin";
const Header = () => {
  const { user, signOut } = useAuth();
  const { isAdmin } = useAdmin();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-semibold text-base sm:text-lg tracking-tight">
          <img src="/lovable-uploads/04db6da8-a3b6-4410-b4d2-b1ae2f3993f9.png" alt="Bliss Beauty & Cosmetics" className="h-8 w-8 sm:h-10 sm:w-10" />
          <span className="hidden sm:inline">Bliss Beauty & Cosmetics</span>
          <span className="sm:hidden">Bliss</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 text-sm">
          <Link to="/catalog" className="hover:text-primary transition-colors">Catalogue</Link>
          <Link to="/order" className="hover:text-primary transition-colors">Order</Link>
          <Link to="/#contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link to="/catalog">Browse</Link>
          </Button>
          {!user ? (
            <Button asChild size="sm">
              <Link to="/auth">Sign In</Link>
            </Button>
          ) : (
            <>
              <span className="hidden md:inline text-sm text-muted-foreground truncate max-w-32">{user.email}</span>
              {isAdmin && (
                <Button asChild variant="outline" size="sm">
                  <Link to="/admin">Admin</Link>
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={signOut}>
                <span className="hidden sm:inline">Sign Out</span>
                <span className="sm:hidden">Out</span>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;