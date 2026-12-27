import "./PageSectionNav.css";

export default function PageSectionNav({
  label,
  items,
  selectedCourseId,
  onCourseSelect,
}) {
  function handleClick(event, item) {
    // Keep normal browser behaviour for modified clicks/new tabs.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (item.courseId && typeof onCourseSelect === "function") {
      event.preventDefault();

      // Use the Training Program page's existing selection and scroll logic.
      onCourseSelect(item.courseId);
    }
  }

  return (
    <nav className="rpto-page-section-nav" aria-label={label}>
      <div className="container">
        <ul>
          {items.map((item, index) => {
            const selected =
              Boolean(item.courseId) &&
              item.courseId === selectedCourseId;

            return (
              <li key={item.id}>
                {index > 0 && (
                  <span
                    className="rpto-page-section-nav__separator"
                    aria-hidden="true"
                  >
                    |
                  </span>
                )}

                <a
                  href={item.href}
                  className={selected ? "is-current" : undefined}
                  aria-current={selected ? "true" : undefined}
                  onClick={(event) => handleClick(event, item)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
