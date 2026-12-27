import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { KSRCT_URL, footerContact } from "../data/siteData";
import "./About.css";

const aboutSubNav = [
  { id: "profile", label: "Profile" },
  { id: "programmes-offered", label: "Programmes Offered" },
  { id: "vision-mission", label: "Vision & Mission" },
  { id: "rpto-about-public-disclosure", label: "Public Disclosure" },
  { id: "parent-organisations", label: "Parent Organisations" },
  { id: "contact-info", label: "Contact" },
];

export default function About() {
  const [activeSec, setActiveSec] = useState("profile");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSec(e.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );

    aboutSubNav.forEach(({ id }) => {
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
    <div className="about-dept-page">
      {/* KSRCT Sub-Navigation Bar */}
      <nav className="dept-subnav" aria-label="About Page Navigation">
        <ul className="dept-subnav__list container">
          {aboutSubNav.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => scrollTo(e, id)}
                className={activeSec === id ? "is-active" : ""}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container dept-content">
        {/* Section 1: Profile / About Department */}
        <section id="profile" className="dept-section">

          <h2 className="dept-heading">About RPTO</h2>
          <p className="dept-para">
            Remote Pilot Training Organisation (RPTO), established under <strong>5 TN Air Sqn Tech NCC</strong> at 
            <strong> K.S. Rangasamy College of Technology (Autonomous), Tiruchengode</strong>, is <strong>India's First NCC-affiliated RPTO</strong> authorized 
            under the Directorate General of Civil Aviation (DGCA) UAS Rules 2021. The organisation aims to produce 
            certified, disciplined, and competent remote drone pilots, academicians, and aerospace researchers through 
            quality flight education and rigorous simulator training.
          </p>
          <p className="dept-para">
            Headed by experienced defence officers from the Indian Air Force and DGCA-certified flight instructors, 
            the RPTO conducts structured training programs in Small and Medium category unmanned aircraft systems (UAS). 
            The center features advanced dual-transmitter simulator pods, dedicated open-air flight testing grounds, 
            and an avionics diagnostic workshop. The RPTO has initiated specialized training batches to enrich students' 
            and NCC cadets' technical piloting skills, and publishes aviation technical insights to promote drone technology 
            across precision agriculture, defence surveillance, disaster response, and industrial infrastructure mapping.
          </p>
        </section>

        {/* Section 2: Programmes Offered */}
        <section id="programmes-offered" className="dept-section">
          <h2 className="dept-heading">Programmes Offered</h2>
          <ul className="dept-bullets">
            <li>
              <strong>DGCA Certified Small Category Remote Pilot Certificate Course</strong> (Up to 5 kg)
            </li>
            <li>
              <strong>DGCA Certified Medium Category Remote Pilot Certificate Course</strong> (25kg + payload)
            </li>
            <li>
              <strong>Small &amp; Medium Category Combined Drone Pilot Training Program</strong>
            </li>
            
          </ul>
          <div style={{ marginTop: "1.2rem" }}>
            <Link to="/training-program" className="dept-link-btn">
              View Curriculum &amp; Module Details &rarr;
            </Link>
          </div>
        </section>

        {/* Section 3: Vision & Mission */}
        <section id="vision-mission" className="dept-section">
          <h2 className="dept-heading">Vision &amp; Mission</h2>
          
          <h3 className="dept-subheading">Vision</h3>
          <p className="dept-para">
            To establish a premier national benchmark in unmanned aviation education, fostering technical excellence, 
            aerospace discipline, and empowering youth and NCC cadets with industry-ready remote piloting capabilities.
          </p>

          <h3 className="dept-subheading" style={{ marginTop: "1.5rem" }}>Mission</h3>
          <ul className="dept-bullets">
            <li>
              Deliver DGCA-compliant UAS flight education with uncompromised focus on aviation safety, airmanship, and regulatory compliance.
            </li>
            <li>
              Provide state-of-the-art simulator and ground school infrastructure for hands-on technical and operational mastery.
            </li>
            <li>
              Nurture leadership and technical innovation among NCC cadets and students to support national drone ecosystem initiatives.
            </li>
          </ul>
        </section>

        <section
          id="rpto-about-public-disclosure"
          className="rpto-about-section rpto-public-disclosure"
          aria-labelledby="rpto-disclosure-heading"
        >
          <h2 id="rpto-disclosure-heading">Public Disclosure</h2>

          <p>View or download the RPTO public disclosure document below.</p>

          <div className="rpto-public-disclosure__actions">
            <a
              className="btn"
              href={`${import.meta.env.BASE_URL}documents/rpto-public-disclosure.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open public disclosure PDF in a new tab"
            >
              Open PDF
            </a>

            <a
              className="btn rpto-public-disclosure__download"
              href={`${import.meta.env.BASE_URL}documents/rpto-public-disclosure.pdf`}
              download="KSRCT-RPTO-Public-Disclosure.pdf"
            >
              Download PDF
            </a>
          </div>

          <iframe
            className="rpto-public-disclosure__viewer"
            src={`${import.meta.env.BASE_URL}documents/rpto-public-disclosure.pdf#view=FitH&toolbar=1&navpanes=1`}
            title="KSRCT RPTO Public Disclosure PDF"
            loading="lazy"
          />

          <p className="rpto-public-disclosure__hint">
            If the preview does not appear on your device, use Open PDF
            or Download PDF above.
          </p>
        </section>

        {/* Section 4: Parent Organisations */}
        <section id="parent-organisations" className="dept-section">
          <h2 className="dept-heading">Parent Organisations</h2>
          <div className="dept-parents-grid">
            <div className="dept-parent-box">
              <h3>K.S. Rangasamy College of Technology</h3>
              <p>
                An Autonomous institution affiliated with Anna University, Chennai, providing world-class educational infrastructure, 
                advanced laboratories, and academic mentorship.
              </p>
              <a href={KSRCT_URL} target="_blank" rel="noopener noreferrer" className="dept-link-btn">
                Visit KSRCT Website &rarr;
              </a>
            </div>

            <div className="dept-parent-box">
              <h3>5 TN Air Sqn Tech NCC</h3>
              <p>
                Premier Air Wing NCC Technical Squadron fostering military discipline, aviation knowledge, and technical leadership 
                among aspiring cadets.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Contact */}
        <section id="contact-info" className="dept-section">
          <h2 className="dept-heading">Contact Information</h2>
          <p className="dept-para">
            <strong>Location:</strong> {footerContact.address}
          </p>
          <p className="dept-para">
            <strong>Telephone:</strong> <a href={`tel:${footerContact.phoneHref}`}>{footerContact.phone}</a> 
          </p>
          <p className="dept-para">
            <strong>Email:</strong> {footerContact.emails.map((e, idx) => (
              <span key={e}>
                <a href={`mailto:${e}`}>{e}</a>
                {idx < footerContact.emails.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        </section>
      </div>
    </div>
  );
}