import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <h3 className="text-gray-900 font-bold text-xl mb-4">SkillForge</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Learn from top instructors — master software development, AI, and programming anytime, anywhere.
          </p>
        </div>

        <div>
          <h4 className="text-gray-900 font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/" className="hover:text-gray-900">Home</Link></li>
            <li><Link to="/courses" className="hover:text-gray-900">All Courses</Link></li>
            <li><Link to="/categories" className="hover:text-gray-900">Categories</Link></li>
            <li><Link to="/about" className="hover:text-gray-900">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gray-900 font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/help" className="hover:text-gray-900">Help Center</Link></li>
            <li><Link to="/faq" className="hover:text-gray-900">FAQs</Link></li>
            <li><Link to="/contact" className="hover:text-gray-900">Contact</Link></li>
            <li><Link to="/terms" className="hover:text-gray-900">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gray-900 font-semibold mb-3">Become an Instructor</h4>
          <p className="text-sm text-gray-600 mb-3">
            Share your skills. Teach software development, AI, and programming to students worldwide.
          </p>

          <Link
            to="/signup"
            className="inline-block mt-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded transition"
          >
            Join as Instructor
          </Link>
        </div>
      </div>

      <div className="border-t border-gray-200 mt-10 pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} SkillForge. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
