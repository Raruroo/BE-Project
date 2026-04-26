import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import toast from 'react-hot-toast';
import { authService } from '../services';

export default function Navbar() {
  const { isLoggedIn, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinkClass = ({ isActive }) =>
    [
      'inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
      isActive
        ? 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200 shadow-sm'
        : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600',
    ].join(' ');

  const mobileNavLinkClass = ({ isActive }) =>
    [
      'flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
      isActive
        ? 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200'
        : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600',
    ].join(' ');

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      logout();
      toast.success('Berhasil logout');
      navigate('/login');
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="interactive text-2xl font-extrabold tracking-tight text-slate-800 hover:text-blue-600">
            Marketplace
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <NavLink
                  to="/"
                  end
                  className={navLinkClass}
                >
                  Beranda
                </NavLink>
                <NavLink
                  to="/sell"
                  className={navLinkClass}
                >
                  Jual Barang
                </NavLink>
                <NavLink
                  to="/profile"
                  className={navLinkClass}
                >
                  Profil
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-red-50 hover:text-red-600 hover:shadow-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={navLinkClass}
                >
                  Masuk
                </NavLink>
                <NavLink
                  to="/register"
                  className={navLinkClass}
                >
                  Daftar
                </NavLink>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="interactive rounded-xl p-2 text-gray-700 hover:bg-slate-100 md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 rounded-2xl bg-white/95 p-2 shadow-lg ring-1 ring-black/5 backdrop-blur">
            {isLoggedIn ? (
              <>
                <NavLink
                  to="/"
                  end
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Beranda
                </NavLink>
                <NavLink
                  to="/sell"
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Jual Barang
                </NavLink>
                <NavLink
                  to="/profile"
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Profil
                </NavLink>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-red-50 hover:text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Masuk
                </NavLink>
                <NavLink
                  to="/register"
                  className={mobileNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Daftar
                </NavLink>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
