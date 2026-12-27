import { useId, useState } from "react";
import { newsItems } from "../data/newsData.js";
import "./News.css";

function NewsPhoto({ item }) {
  const [failed, setFailed] = useState(false);

  const imageUrl = item.image
    ? import.meta.env.BASE_URL + item.image.replace(/^\/+/, "")
    : "";

  return (
    <figure className="news-photo">
      {imageUrl && !failed ? (
        <img
          src={imageUrl}
          alt={item.imageAlt || item.title}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="news-photo-placeholder"
          role="img"
          aria-label={
            failed ? "Photograph unavailable" : "Photograph to be added"
          }
        >
          <strong>
            {failed ? "Photograph unavailable" : "Image to be added"}
          </strong>
          <span>
            {failed
              ? "Check the image filename and folder."
              : "Your news photograph will appear here."}
          </span>
        </div>
      )}
    </figure>
  );
}

function NewsArticle({ item, reverse }) {
  const [expanded, setExpanded] = useState(false);
  const headingId = useId();
  const detailsId = useId();

  const paragraphs = Array.isArray(item.details)
    ? item.details.filter(
        (text) => typeof text === "string" && text.trim()
      )
    : [];

  return (
    <article
      className={"news-row" + (reverse ? " news-row--reverse" : "")}
      aria-labelledby={headingId}
    >
      <NewsPhoto
        key={item.image || item.id + "-placeholder"}
        item={item}
      />

      <div className="news-content">
        {item.isPlaceholder && (
          <p className="news-preview-label">Content to be added</p>
        )}

        <h3 id={headingId} className="news-title">
          {item.title}
        </h3>

        {paragraphs.length > 0 && (
          <>
            <div
              id={detailsId}
              className="news-details"
              hidden={!expanded}
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="news-actions">
              <button
                type="button"
                className="btn news-read-more"
                aria-expanded={expanded}
                aria-controls={detailsId}
                aria-label={
                  (expanded ? "Read less about " : "Read more about ") +
                  item.title
                }
                onClick={() => setExpanded((current) => !current)}
              >
                {expanded ? "Read Less" : "Read More"}
                <span aria-hidden="true">
                  {expanded ? "\u2212" : "+"}
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default function News() {
  return (
    <section
      className="page-section rpto-news"
      aria-labelledby="rpto-news-heading"
    >
      <div className="container">
        <header className="news-introduction">
          <h2 id="rpto-news-heading" className="section-title">
            News <span>&amp; Events</span>
          </h2>
        </header>

        {newsItems.length > 0 ? (
          <div className="news-list">
            {newsItems.map((item, index) => (
              <NewsArticle
                key={item.id}
                item={item}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
        ) : (
          <p className="news-empty">
            News and announcements will be published here.
          </p>
        )}
      </div>
    </section>
  );
}