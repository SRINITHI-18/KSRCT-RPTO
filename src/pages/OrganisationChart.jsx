import { useState } from "react";
import { Link } from "react-router-dom";
import { officialOrgData, HELP_DESK_URL } from "../data/siteData";
import "./OrganisationChart.css";

function MemberAvatar({ image, initials, alt }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="org-avatar">
      {!imgError && image ? (
        <img
          src={image}
          alt={alt}
          onError={() => setImgError(true)}
          className="org-avatar__img"
        />
      ) : (
        <span className="org-avatar__fallback">{initials}</span>
      )}
    </div>
  );
}

function MemberCard({ role, name, image, initials }) {
  return (
    <div className="org-member-card">
      <MemberAvatar image={image} initials={initials} alt={name} />
      <div className="org-member-card__content">
        <span className="org-member-card__role">{role}</span>
        <h4 className="org-member-card__name">{name}</h4>
      </div>
    </div>
  );
}

function InstructorCard({ role, name, image, initials }) {
  return (
    <div className="rpi-card">
      <MemberAvatar image={image} initials={initials} alt={name} />
      <div className="rpi-card__content">
        <span className="rpi-card__role">{role}</span>
        <h4 className="rpi-card__name">{name}</h4>
      </div>
    </div>
  );
}

export default function OrganisationChart() {
  const { header, hoo, accountableManager, adminStaff, rpisHeader, rpis } = officialOrgData;

  return (
    <>
      <section className="page-section">
        <div className="container">
          <p className="eyebrow eyebrow--center">Leadership & Operational Hierarchy</p>
          <h2 className="section-title section-title--center">
            Organisation <span>Chart</span>
          </h2>

          <div className="chart-board">
            {/* Header Box */}
            <div className="chart-header">
              <div className="chart-header__brand">
                <img
                  src="/images/ksrct-logo.png"
                  alt=""
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
                <div>
                  <h3>{header.institution}</h3>
                  <p className="chart-header__sub">{header.sub}</p>
                </div>
              </div>

              <div className="chart-header__banner">
                <h2>{header.unit}</h2>
                <h3>{header.org}</h3>
                <p>{header.tag}</p>
              </div>
            </div>

            {/* Hierarchy Flow */}
            <div className="chart-tree">
              {/* 1. HOO / Director */}
              <div className="chart-node">
                <MemberCard {...hoo} />
              </div>

              <div className="chart-arrow">&#8595;</div>

              {/* 2. Accountable Manager */}
              <div className="chart-node">
                <MemberCard {...accountableManager} />
              </div>

              <div className="chart-arrow">&#8595;</div>

              {/* 3. Admin Staff */}
              <div className="chart-node">
                <MemberCard {...adminStaff} />
              </div>

              <div className="chart-arrow">&#8595;</div>

              {/* 4. RPIs Group with full Tree Connector */}
              <div className="rpis-group">
                <div className="rpis-group__badge">
                  <h3>{rpisHeader.title}</h3>
                  <p>{rpisHeader.sub}</p>
                </div>

                <div className="rpis-connectors-tree" aria-hidden="true">
                  <div className="tree-stem-top"></div>
                  <div className="tree-branch-row">
                    <div className="tree-drop-col">
                      <div className="tree-drop-line"></div>
                      <span className="tree-arrow">&#8595;</span>
                    </div>
                    <div className="tree-drop-col">
                      <div className="tree-drop-line"></div>
                      <span className="tree-arrow">&#8595;</span>
                    </div>
                    <div className="tree-drop-col">
                      <div className="tree-drop-line"></div>
                      <span className="tree-arrow">&#8595;</span>
                    </div>
                  </div>
                </div>

                <div className="rpis-grid">
                  {rpis.map((rpi) => (
                    <InstructorCard key={rpi.name} {...rpi} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Train Under Certified Air Force & RPAS Instructors</h2>
            <p>Join the next batch of DGCA Remote Pilot Certificate training at KSRCT.</p>
          </div>
          <div className="cta-band__actions">
            <Link className="btn btn--light" to="/enroll">Enroll Now</Link>
            <a className="btn btn--outline-light" href={HELP_DESK_URL} target="_blank" rel="noopener noreferrer">
              Help Desk
            </a>
          </div>
        </div>
      </section>
    </>
  );
}