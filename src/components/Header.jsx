import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../redux/slices/authSlice';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentUser = useSelector((state) => state.auth.currentUser);
  const isLoggedIn = !!currentUser;

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
    dispatch(logoutUser());
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    navigate(term ? `/courses?search=${encodeURIComponent(term)}` : '/courses');
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-6">
        <div className="flex items-center gap-8 min-w-0">
          <Link to="/" className="shrink-0 font-display text-xl font-semibold text-spark tracking-tight">
            Skill<span className="text-ember-hot">Forge</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="text-steel hover:text-spark transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <form onSubmit={handleSearch} className="relative hidden md:block flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-dim" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search courses..."
            className="w-full pl-9 pr-3 py-2 bg-panel border border-line rounded-lg text-sm text-spark placeholder-steel-dim
                       focus:outline-none focus:border-ember-core transition-colors"
          />
        </form>

        <div className="hidden md:flex items-center gap-3 text-sm font-medium shrink-0">
          {isLoggedIn ? (
            <>
              {currentUser?.role === 'student' && (
                <Link
                  to="/student"
                  className="px-4 py-2 border border-line rounded-lg text-steel hover:text-spark hover:border-steel-dim transition-colors"
                >
                  Student Dashboard
                </Link>
              )}
              {currentUser?.role === 'teacher' && (
                <Link
                  to="/teacher"
                  className="px-4 py-2 border border-line rounded-lg text-steel hover:text-spark hover:border-steel-dim transition-colors"
                >
                  Teacher Dashboard
                </Link>
              )}
              {currentUser?.role === 'superadmin' && (
                <Link
                  to="/admin"
                  className="px-4 py-2 border border-line rounded-lg text-steel hover:text-spark hover:border-steel-dim transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-line rounded-lg text-steel hover:text-spark hover:border-steel-dim transition-colors"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 border border-line rounded-lg text-steel hover:text-spark hover:border-steel-dim transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg bg-ember-core text-spark hover:bg-ember-core-dim transition-colors"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden text-steel"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-line px-5 py-5 space-y-4 text-sm font-medium">
          <form onSubmit={handleSearch} className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-dim" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search courses..."
              className="w-full pl-9 pr-3 py-2 bg-panel border border-line rounded-lg text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core"
            />
          </form>

          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block text-steel hover:text-spark"
            >
              {link.label}
            </Link>
          ))}

          {isLoggedIn ? (
            <div className="flex flex-col gap-3">
              {currentUser?.role === 'student' && (
                <Link
                  to="/student"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2 border border-line rounded-lg text-steel text-center"
                >
                  Student Dashboard
                </Link>
              )}
              {currentUser?.role === 'teacher' && (
                <Link
                  to="/teacher"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2 border border-line rounded-lg text-steel text-center"
                >
                  Teacher Dashboard
                </Link>
              )}
              {currentUser?.role === 'superadmin' && (
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2 border border-line rounded-lg text-steel text-center"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => { handleLogout(); setMenuOpen(false); }}
                className="block w-full text-left px-4 py-2 border border-line rounded-lg text-steel"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 pt-2">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2 border border-line rounded-lg text-steel text-center"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2 rounded-lg bg-ember-core text-spark text-center"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
