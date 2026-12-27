import PageSectionNav from "../components/PageSectionNav.jsx";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { trainingCourses } from "../data/trainingCurriculum.js";
import "./TrainingProgram.css";

const tabId = (courseId) => `rpto-tp-tab-${courseId}`;
const panelId = (courseId) => `rpto-tp-panel-${courseId}`;

function CourseSummaryCard({ course, onView }) {
  return (
    <article
      className="tp-summary-card"
      aria-labelledby={`rpto-tp-summary-${course.id}`}
    >
      <h3 id={`rpto-tp-summary-${course.id}`}>
        {course.label}
      </h3>

      <dl className="tp-summary-facts">
        <div>
          <dt>Aircraft specification</dt>
          <dd>{course.summarySpecification}</dd>
        </div>

        <div>
          <dt>Duration</dt>
          <dd>{course.durationDays} Days</dd>
        </div>
      </dl>

      <button
        type="button"
        className="btn tp-summary-action"
        onClick={() => onView(course.id)}
        aria-label={`View ${course.label} curriculum`}
        aria-controls={panelId(course.id)}
      >
        View Curriculum
        <span aria-hidden="true">&rarr;</span>
      </button>
    </article>
  );
}

function CourseTabs({ selectedId, onSelect }) {
  const tabRefs = useRef([]);
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const updateOrientation = () => setVertical(media.matches);

    updateOrientation();
    media.addEventListener("change", updateOrientation);

    return () => {
      media.removeEventListener("change", updateOrientation);
    };
  }, []);

  function handleKeyDown(event, index) {
    const count = trainingCourses.length;
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % count;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + count) % count;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    onSelect(trainingCourses[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      className="tp-course-tabs"
      role="tablist"
      aria-label="Choose a training programme"
      aria-orientation={vertical ? "vertical" : "horizontal"}
    >
      {trainingCourses.map((course, index) => {
        const selected = selectedId === course.id;

        return (
          <button
            key={course.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={tabId(course.id)}
            aria-selected={selected}
            aria-controls={panelId(course.id)}
            tabIndex={selected ? 0 : -1}
            className={`tp-course-tab${selected ? " is-selected" : ""}`}
            onClick={() => onSelect(course.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span>{course.label}</span>
            <small>{course.durationDays} Days</small>
          </button>
        );
      })}
    </div>
  );
}

function DayAccordion({
  courseId,
  day,
  isOpen,
  onToggle,
  triggerRef,
  onKeyDown,
}) {
  const baseId = `rpto-tp-${courseId}-day-${day.number}`;
  const triggerId = `${baseId}-trigger`;
  const contentId = `${baseId}-content`;

  return (
    <li className={`tp-day${isOpen ? " is-open" : ""}`}>
      <h4 className="tp-day-heading">
        <button
          ref={triggerRef}
          type="button"
          id={triggerId}
          className="tp-day-trigger"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => onToggle(day.number)}
          onKeyDown={onKeyDown}
        >
          <span className="tp-day-number">
            <span>Day</span>
            <strong>{String(day.number).padStart(2, "0")}</strong>
          </span>

          <span className="tp-day-title">
            {day.title}
          </span>

          <span className="tp-day-indicator" aria-hidden="true">
            {isOpen ? "\u2212" : "+"}
          </span>
        </button>
      </h4>

      <div
        id={contentId}
        className="tp-day-panel"
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isOpen}
      >
        <div className="tp-day-clip">
          <ul className="tp-day-topics">
            {day.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

function CurriculumPanel({ course, active, openDay, onToggle }) {
  const triggerRefs = useRef([]);

  function handleDayKeyDown(event, index) {
    const count = course.days.length;
    let nextIndex;

    switch (event.key) {
      case "ArrowDown":
        nextIndex = (index + 1) % count;
        break;
      case "ArrowUp":
        nextIndex = (index - 1 + count) % count;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    triggerRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      id={panelId(course.id)}
      className="tp-curriculum-panel"
      role="tabpanel"
      aria-labelledby={tabId(course.id)}
      hidden={!active}
      tabIndex={0}
    >
      <div className="tp-panel-heading">
        <div>
          <h3>{course.title}</h3>
          <p>
            <strong>Aircraft specification:</strong>{" "}
            {course.specification}
          </p>
        </div>

        <span className="tp-duration-badge">
          {course.durationDays} Days
        </span>
      </div>

      <ol className="tp-day-list" aria-label={`${course.label} training days`}>
        {course.days.map((day, index) => (
          <DayAccordion
            key={`${course.id}-${day.number}`}
            courseId={course.id}
            day={day}
            isOpen={active && openDay === day.number}
            onToggle={onToggle}
            triggerRef={(node) => {
              triggerRefs.current[index] = node;
            }}
            onKeyDown={(event) => handleDayKeyDown(event, index)}
          />
        ))}
      </ol>
    </div>
  );
}

export default function TrainingProgram() {
  const [selectedId, setSelectedId] = useState(trainingCourses[0].id);
  const [openDay, setOpenDay] = useState(1);
  const curriculumRef = useRef(null);

  function selectCourse(courseId) {
    if (courseId === selectedId) return;

    setSelectedId(courseId);
    setOpenDay(1);
  }

  function viewCurriculum(courseId) {
    setSelectedId(courseId);
    setOpenDay(1);

    // Wait for React to display the selected panel before moving focus.
    window.requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      document
        .getElementById(panelId(courseId))
        ?.focus({ preventScroll: true });

      curriculumRef.current?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    });
  }

  function toggleDay(dayNumber) {
    setOpenDay((current) =>
      current === dayNumber ? null : dayNumber
    );
  }

  return (
    <div className="rpto-training">
      {/* TRAINING PAGE SUBNAV START */}
      <PageSectionNav
        label="Training Program sections"
        selectedCourseId={selectedId}
        onCourseSelect={viewCurriculum}
        items={[
          {
            id: "overview",
            label: "Overview",
            href: "#rpto-training-overview",
          },
          ...trainingCourses.map((course) => ({
            id: course.id,
            label: course.label,
            href: "#rpto-training-curriculum",
            courseId: course.id,
          })),
          {
            id: "enroll",
            label: "Enroll Now",
            href: "#rpto-training-enroll",
          },
        ]}
      />
      {/* TRAINING PAGE SUBNAV END */}

      <section id="rpto-training-overview"
        className="page-section tp-introduction"
        aria-labelledby="rpto-training-heading"
      >
        <div className="container">
          <p className="eyebrow">Training Program</p>

          <h2 id="rpto-training-heading" className="section-title">
            Drone Pilot Training <span>Programs</span>
          </h2>

          <p className="body-text tp-introduction-copy">
            Explore our structured drone pilot training programs designed
            to develop technical knowledge, flight skills, operational
            safety and practical expertise in unmanned aircraft systems.
          </p>

          <div className="tp-summary-grid">
            {trainingCourses.map((course) => (
              <CourseSummaryCard
                key={course.id}
                course={course}
                onView={viewCurriculum}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        ref={curriculumRef}
        id="rpto-training-curriculum"
        className="page-section tp-curriculum"
        aria-labelledby="rpto-curriculum-heading"
      >
        <div className="container">
          <p className="eyebrow">Explore the curriculum</p>

          <h2 id="rpto-curriculum-heading" className="section-title">
            Day-wise <span>Curriculum</span>
          </h2>

          <p className="body-text tp-curriculum-instructions">
            Select your programme and open a day to view its training
            topics. One day remains open at a time.
          </p>

          <CourseTabs
            selectedId={selectedId}
            onSelect={selectCourse}
          />

          {trainingCourses.map((course) => (
            <CurriculumPanel
              key={course.id}
              course={course}
              active={selectedId === course.id}
              openDay={openDay}
              onToggle={toggleDay}
            />
          ))}
        </div>
      </section>

      <section id="rpto-training-enroll"
        className="cta-band tp-training-cta"
        aria-labelledby="rpto-training-cta-heading"
      >
        <div className="container cta-band__inner">
          <div>
            <h2 id="rpto-training-cta-heading">
              Ready to Begin Your Drone Pilot Training?
            </h2>

            <p>
              Choose your training program and take the next step towards
              developing your drone piloting skills.
            </p>
          </div>

          <div className="cta-band__actions">
            <Link className="btn btn--light" to="/enroll">
              Enroll Now
            </Link>

            <a className="btn btn--outline-light" href="#help-desk">
              Ask a Question
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}