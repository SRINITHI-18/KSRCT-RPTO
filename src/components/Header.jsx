import { useState } from "react";
import { ksrctNav, KSRCT_URL } from "../data/siteData";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__code">TNEA Code: <strong>2607</strong></span>
          <a className="topbar__link" href={KSRCT_URL}>&larr; Back to KSRCT main site</a>
        </div>
      </div>

      <div className="mainnav">
        <div className="container mainnav__inner">
          <a href={KSRCT_URL} className="brand" aria-label="K.S.Rangasamy College of Technology home">
            <img
              src="/images/ksrct-logo.png"
              alt=""
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <span className="brand__text">
              <span className="brand__name">K.S.RANGASAMY</span>
              <span className="brand__sub">COLLEGE OF TECHNOLOGY</span>
              <span className="brand__place">AUTONOMOUS | TIRUCHENGODE</span>
            </span>
          </a>

          <button
            className="mainnav__toggle"
            aria-expanded={open}
            aria-controls="ksrct-menu"
            onClick={() => setOpen((o) => !o)}
          >
            &#9776; <span className="sr-only">Menu</span>
          </button>

          <ul id="ksrct-menu" className={`mainnav__menu ${open ? "is-open" : ""}`}>
            {ksrctNav.map((item) => (
              <li key={item}>
                <a href={KSRCT_URL} className={item === "Academics" ? "is-current" : ""}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
