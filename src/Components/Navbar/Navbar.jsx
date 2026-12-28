import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./navbar.css";

const links = [
  { name: "Home", path: "/" },
  { name: "Education", path: "/education" },
  { name: "Experience", path: "/experience" },
  { name: "Projects", path: "/projects" },
  // { name: "Open Source", path: "/opensource" },
  { name: "Contact Me", path: "/contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav">
      <Link to="/" className="logo" onClick={() => setOpen(false)}>
        <h1>&lt; Portfolio /&gt;</h1>
      </Link>

      <button
        type="button"
        className="menu-btn"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>

      <ul className={open ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <li key={link.name}>
            <NavLink
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
