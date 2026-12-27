import { NavLink } from "react-router-dom";
import { rptoTabs } from "../data/siteData";
import "./TabNav.css";

export default function TabNav() {
  return (
    <nav className="tab-nav" aria-label="RPTO pages">
      <ul className="tab-nav__list container">
        {rptoTabs.map((tab) => (
          <li key={tab.path}>
            <NavLink
              to={tab.path}
              end={tab.path === "/"}
              className={({ isActive }) => `tab-nav__link${isActive ? " is-active" : ""}`}
            >
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
