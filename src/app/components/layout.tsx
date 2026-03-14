import { Outlet, Link, useNavigate, useLocation } from "react-router";
import { BookOpen, Home, User, LogOut, Menu, X } from "lucide-react";
import { authService } from "../lib/auth";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
  }, [location]);

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    navigate("/login");
    setMobileMenuOpen(false);
  };

  const handleLogin = () => {
    navigate("/login");
    setMobileMenuOpen(false);
  };

  const NavLinks = () => (
    <>
      <Link
        to="/"
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#F4F4F4] transition-colors"
        onClick={() => setMobileMenuOpen(false)}
      >
        <Home className="w-5 h-5" />
        <span>Início</span>
      </Link>
      <Link
        to="/quizzes"
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#F4F4F4] transition-colors"
        onClick={() => setMobileMenuOpen(false)}
      >
        <BookOpen className="w-5 h-5" />
        <span>Quizzes</span>
      </Link>
      <Link
        to="/books"
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#F4F4F4] transition-colors"
        onClick={() => setMobileMenuOpen(false)}
      >
        <BookOpen className="w-5 h-5" />
        <span>Livros</span>
      </Link>
      {isAuthenticated && (
        <Link
          to="/profile"
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#F4F4F4] transition-colors"
          onClick={() => setMobileMenuOpen(false)}
        >
          <User className="w-5 h-5" />
          <span>Perfil</span>
        </Link>
      )}
    </>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-[#D8D8D8] sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0176D3] to-[#0D9DDA] flex items-center justify-center">
                <span className="text-white text-xl font-bold">S</span>
              </div>
              <span className="text-xl font-semibold text-[#032D60]">StudAI</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              <NavLinks />
            </nav>

            {/* Desktop Auth Button */}
            <div className="hidden md:block">
              {isAuthenticated ? (
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </Button>
              ) : (
                <Button onClick={handleLogin} className="bg-[#0176D3] hover:bg-[#0B5CAB]">
                  Entrar
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-[#F4F4F4]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-[#D8D8D8]">
              <nav className="flex flex-col gap-2">
                <NavLinks />
                <div className="mt-4 px-4">
                  {isAuthenticated ? (
                    <Button
                      onClick={handleLogout}
                      variant="outline"
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sair
                    </Button>
                  ) : (
                    <Button
                      onClick={handleLogin}
                      className="w-full bg-[#0176D3] hover:bg-[#0B5CAB]"
                    >
                      Entrar
                    </Button>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#032D60] text-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0176D3] to-[#0D9DDA] flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="font-semibold">StudAI</span>
            </div>
            <div className="text-center">
              <p className="text-sm text-[#BBBBBB]">
                © 2026 StudAI - Plataforma de estudos de Inteligência Artificial
              </p>
              <p className="text-xs text-[#BBBBBB] italic mt-1">
                Repetitio est mater studiorum
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}