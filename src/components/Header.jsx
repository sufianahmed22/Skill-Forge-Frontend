import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../redux/slices/authSlice';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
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

  return (
    <header className="sticky top-0 z-50 bg-white text-gray-700 shadow-md border-b border-gray-200">
      <div className="max-w-8xl mx-auto px-5 py-4 flex items-center justify-between">

        {/* Left Section: Logo + Explore + Search */}
        <div className="flex items-center space-x-10">
          <Link to="/" className="text-2xl font-extrabold text-gray-900 tracking-tight">
            SkillForge
          </Link>

          <Link
            to="/explore"
            className="text-sm font-medium text-gray-700 hover:text-gray-900 hidden md:inline-block transition"
          >
            Explore
          </Link>

          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search courses..."
              className="px-4 py-2 bg-gray-100 w-md rounded-md text-gray-800 placeholder-gray-500 text-sm border border-gray-300
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Right Section: Nav + Auth */}
        <div className="hidden md:flex items-center space-x-4 text-sm font-medium">
          <nav className="flex space-x-6">
            <Link to="/" className="hover:text-gray-900 text-gray-700 transition">Home</Link>
            <Link to="/courses" className="hover:text-gray-900 text-gray-700 transition">Courses</Link>
          </nav>

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="px-4 py-1.5 border border-gray-400 rounded hover:bg-gray-100 hover:text-gray-900 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-1.5 border border-gray-400 rounded hover:bg-gray-100 hover:text-gray-900 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Signup
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-5 py-4 space-y-3 text-sm font-medium text-gray-700">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block hover:text-gray-900">Home</Link>
          <Link to="/courses" onClick={() => setMenuOpen(false)} className="block hover:text-gray-900">Courses</Link>
          <Link to="/explore" onClick={() => setMenuOpen(false)} className="block hover:text-gray-900">Explore</Link>

          <input
            type="text"
            placeholder="Search..."
            className="mt-2 w-full px-4 py-2 bg-gray-100 text-gray-800 placeholder-gray-500 text-sm rounded-md border border-gray-300
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {isLoggedIn ? (
            <button
              onClick={() => { handleLogout(); setMenuOpen(false); }}
              className="block mt-3 w-full px-4 py-2 border border-gray-400 rounded hover:bg-gray-100 transition text-left"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block mt-3 px-4 py-2 border border-gray-400 rounded hover:bg-gray-100 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 bg-blue-600 rounded text-white hover:bg-blue-700 transition"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
