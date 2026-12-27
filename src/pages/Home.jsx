import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  homeSections, aboutUs, whyChooseUs, trainingSteps, licenseReasons,
} from "../data/siteData";
import "./Home.css";

function SectionAction({ to, href, children, light }) {
  const cls = `btn${light ? " btn--light" : ""}`;
  if (href) {
    return <a className={cls} href={href}>{children}</a>;
  }
  return <Link className={cls} to={to}>{children}</Link>;
}

export default function Home() {
  const [active, setActive] = useState(homeSections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    homeSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <nav className="subnav" aria-label="Home sections">
        <ul className="subnav__list container">
          {homeSections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => scrollTo(e, id)}
                className={active === id ? "is-active" : ""}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* About Section */}
      <section id="about-us" className="home-section">
        <div className="container about-center">
          <h2 className="section-title section-title--center">
            About <span>5 TN Air Sqn Tech NCC RPTO</span>
          </h2>
          <div className="about-center__content">
            {aboutUs.text.map((p, i) => (
              <p key={i} className="body-text about-center__text">{p}</p>
            ))}
            <div className="center" style={{ marginTop: "1.8rem" }}>
              <SectionAction to="/about">Know More</SectionAction>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="home-section home-section--soft">
        <div className="container">
          <p className="eyebrow eyebrow--center">Why Choose us</p>
          <h2 className="section-title section-title--center">
            India's First <span>NCC Remote Pilot Training Organisation</span>
          </h2>
          <div className="features">
            {whyChooseUs.map((f) => (
              <article key={f.title} className="feature">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
          <div className="center">
            <SectionAction to="/training-program">Explore Training Program</SectionAction>
          </div>
        </div>
      </section>

      {/* Enroll Now Band with Logo Emblem */}
      <section id="enroll-now" className="enroll-band">
        <div className="container enroll-band__inner">
          <div className="enroll-band__content">
            <img
              src="/images/rpto-logo.png"
              alt="RPTO 5 TN Air Sqn NCC Logo"
              className="enroll-band__logo"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <div className="enroll-band__text">
              <h2>Drone Pilot Training Program</h2>
              <p>Turn your passion for drones into a profession. Join the RPTO of 5 TN Air Sqn Tech NCC.</p>
            </div>
          </div>
          <SectionAction to="/enroll" light>Enroll Now</SectionAction>
        </div>
      </section>

      {/* Training Program Section */}
      <section id="training-program" className="home-section">
        <div className="container">
          <p className="eyebrow eyebrow--center">Small &amp; Medium Category Drone</p>
          <h2 className="section-title section-title--center">About <span>Training Program</span></h2>
          <ol className="steps">
            {trainingSteps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step__no">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="center">
            <SectionAction to="/training-program">View Full Program</SectionAction>
          </div>
        </div>
      </section>

      {/* Why We Get License */}
      <section id="why-license" className="home-section home-section--grey">
        <div className="container">
          <h2 className="section-title section-title--center">Why We Get License</h2>
          <div className="license-grid">
            {licenseReasons.map((r) => (
              <article key={r.no} className={`license-card license-card--${r.theme}`}>
                <span className="license-card__no">{r.no}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}