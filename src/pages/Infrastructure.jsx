import { useState } from "react";
import {
  infrastructureIntro,
  rptoFacilities,
} from "../data/infrastructureContent.js";
import "./Infrastructure.css";

function FacilityPhoto({ facility }) {
  const [failed, setFailed] = useState(false);

  const imageUrl =
    `${import.meta.env.BASE_URL}images/infrastructure/${facility.image}`;

  return (
    <figure className="infra-photo">
      {failed ? (
        <div
          className="infra-photo-placeholder"
          role="img"
          aria-label={`${facility.title}: photograph to be added`}
        >
          <span className="infra-photo-placeholder__title">
            Photograph to be added
          </span>

          <span className="infra-photo-placeholder__description">
            Add your photo using this filename:
          </span>

          <code>{facility.image}</code>
        </div>
      ) : (
        <a
          className="infra-photo-link"
          href={imageUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the full-size ${facility.title} photograph in a new tab`}
        >
          <img
            src={imageUrl}
            alt={`${facility.title} at KSRCT RPTO`}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        </a>
      )}

      <figcaption>{facility.title}</figcaption>
    </figure>
  );
}

function FacilitySection({ facility }) {
  const sectionId = `infra-${facility.id}`;
  const headingId = `${sectionId}-heading`;

  return (
    <section
      id={sectionId}
      className="infra-facility-section"
      aria-labelledby={headingId}
    >
      <h3 id={headingId} className="infra-facility-heading">
        {facility.title}
      </h3>

      <FacilityPhoto key={facility.image} facility={facility} />

      <div className="infra-facility-description">
        <p>{facility.description}</p>
      </div>
    </section>
  );
}

export default function Infrastructure() {
  return (
    <article
      className="rpto-infrastructure"
      aria-labelledby="infra-page-heading"
    >
      <nav
        className="infra-section-nav"
        aria-label="Infrastructure facilities"
      >
        <div className="container">
          <ul>
            {rptoFacilities.map((facility, index) => (
              <li key={facility.id}>
                {index > 0 && (
                  <span
                    className="infra-nav-separator"
                    aria-hidden="true"
                  >
                    |
                  </span>
                )}

                <a href={`#infra-${facility.id}`}>
                  {facility.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="page-section infra-introduction">
        <div className="container">
          <h2 id="infra-page-heading" className="section-title">
            Our <span>Infrastructure</span>
          </h2>

          <div className="infra-summary">
            {infrastructureIntro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      

      <div className="container">
        {rptoFacilities.map((facility) => (
          <FacilitySection key={facility.id} facility={facility} />
        ))}
      </div>
    </article>
  );
}