import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-ink text-steel border-t border-line">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display text-spark font-semibold text-xl mb-3">
            Skill<span className="text-ember-hot">Forge</span>
          </h3>
          <p className="text-sm leading-relaxed max-w-xs">
            Structured courses, real labs, and graded quizzes — built for people who learn
            by building, not by watching.
          </p>
        </div>

        <div>
          <h4 className="text-spark font-medium mb-3 text-sm">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/courses" className="hover:text-spark transition-colors">All courses</Link></li>
            <li><Link to="/pricing" className="hover:text-spark transition-colors">Pricing</Link></li>
            <li><Link to="/signup" className="hover:text-spark transition-colors">Create an account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-spark font-medium mb-3 text-sm">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="mailto:sales@skillforge.example" className="hover:text-spark transition-colors">
                sales@skillforge.example
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-spark font-medium mb-3 text-sm">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy" className="hover:text-spark transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-spark transition-colors">Terms of Service</Link></li>
            <li><Link to="/refund-policy" className="hover:text-spark transition-colors">Refund Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line px-6 py-6 text-center text-xs text-steel-dim font-mono">
        © {new Date().getFullYear()} Skill Forge
      </div>
    </footer>
  );
};

export default Footer;
