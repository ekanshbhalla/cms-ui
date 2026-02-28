import React from 'react';
import { Link } from 'react-router-dom';
import { PenTool, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <PenTool size={24} /> CMS Platform
      </div>
      <div className="nav-links">
        <Link to="/" className="nav-link">
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link to="/editor" className="btn-primary">
          New Article
        </Link>
      </div>
    </nav>
  );
}
