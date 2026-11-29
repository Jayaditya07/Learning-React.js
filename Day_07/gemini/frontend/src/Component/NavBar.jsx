import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">

                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">✦</span>
                    My AI
                </Link>

                <ul className="navbar-links">
                    <li>
                        <Link to="/" className="nav-link">Home</Link>
                    </li>

                    <li>
                        <Link to="/MyAI" className="nav-link">My AI</Link>
                    </li>
                </ul>

                <Link to="/MyAI" className="get-started">
                    Get Started →
                </Link>

            </div>
        </nav>
    );
}