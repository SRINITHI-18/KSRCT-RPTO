import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import * as siteData from "../data/siteData.js";
import "./EnquiryPopup.css";

const savedCourses = Array.isArray(siteData.courseOptions)
  ? siteData.courseOptions.filter(
      (course) => typeof course === "string" && course.trim()
    )
  : [];

const courses = savedCourses.length
  ? savedCourses
  : ["Small Category", "Medium Category", "Small & Medium Category"];

const fields = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter your email address",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "10-digit mobile number",
    autoComplete: "tel-national",
  },
  {
    name: "course",
    label: "Select Course",
    options: courses,
  },
  {
    name: "location",
    label: "Your Location",
    type: "text",
    placeholder: "Ex: Tiruchengode, Salem...",
    autoComplete: "address-level2",
  },
  {
    name: "whenJoin",
    label: "When would you like to join?",
    options: ["Immediately", "Next Month", "Just Enquiry"],
  },
];

export default function EnquiryPopup() {
  const { pathname } = useLocation();

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const contact = siteData.footerContact ?? {};

  const email = Array.isArray(contact.emails)
    ? contact.emails.find(
        (value) => typeof value === "string" && value.trim()
      )
    : "";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    // RPTO POPUP: TRAINING PROGRAM AND ENROLL ONLY
    const popupPage = pathname.replace(/\/+$/, "") || "/";
    if (!["/training-program", "/enroll"].includes(popupPage)) {
      return;
    }

    let previousFocus = null;
    let previousOverflow = "";
    let scrollLocked = false;

    function restorePage() {
      if (!scrollLocked) return;

      document.body.style.overflow = previousOverflow;
      scrollLocked = false;

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({ preventScroll: true });
      }
    }

    dialog.addEventListener("close", restorePage);

    // Open once for each pathname visit.
    // Home section-anchor clicks do not reopen the popup.
    const timer = window.setTimeout(() => {
      if (!dialog.isConnected || dialog.open) return;

      previousFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;

      dialog.showModal();

      document.body.style.overflow = "hidden";
      scrollLocked = true;

      // Focus Close first, avoiding an automatic mobile keyboard.
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 800);

    return () => {
      window.clearTimeout(timer);
      dialog.removeEventListener("close", restorePage);

      if (dialog.open) {
        dialog.close();
      }

      restorePage();
    };
  }, [pathname]);

  function closePopup() {
    dialogRef.current?.close();
  }

  function handleBackdropClick(event) {
    if (event.target !== event.currentTarget) return;

    const bounds = event.currentTarget.getBoundingClientRect();

    const outside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (outside) closePopup();
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="rpto-enquiry"
      aria-labelledby="rpto-enquiry-title"
      aria-describedby="rpto-enquiry-description"
      onClick={handleBackdropClick}
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="rpto-enquiry__close"
        aria-label="Close enquiry popup"
        onClick={closePopup}
      >
        &#215;
      </button>

      <div className="rpto-enquiry__scroll">
        <div className="rpto-enquiry__grid">
          <aside className="rpto-enquiry__intro">
            <p className="rpto-enquiry__eyebrow">KSRCT RPTO</p>

            <h2 id="rpto-enquiry-title">
              Start your <span>Drone Pilot Journey</span>
            </h2>

            <p
              id="rpto-enquiry-description"
              className="rpto-enquiry__description"
            >
              Explore training options with 5 TN Air Sqn Tech NCC at
              K.S. Rangasamy College of Technology.
            </p>

            <div className="rpto-enquiry__divider" />

            <h3>How can we help?</h3>

            <ul className="rpto-enquiry__topics">
              <li>Course options and joining dates</li>
              <li>Theory, ground and simulator training</li>
              <li>Practical flight training enquiries</li>
              <li>Eligibility and required documents</li>
              <li>Hostel and admission enquiries</li>
            </ul>

            <div className="rpto-enquiry__contact">
              <p>Prefer to speak with us?</p>

              {contact.phoneHref && contact.phone && (
                <>
                  <a
                    className="rpto-enquiry__call"
                    href={"tel:" + contact.phoneHref}
                  >
                    Call Help Desk
                  </a>

                  <p className="rpto-enquiry__phone">
                    {contact.phone}
                  </p>
                </>
              )}

              {email && (
                <a
                  className="rpto-enquiry__email"
                  href={"mailto:" + email}
                >
                  {email}
                </a>
              )}
            </div>
          </aside>

          <form
            className="rpto-enquiry__form"
            onSubmit={(event) => event.preventDefault()}
            aria-describedby="rpto-enquiry-status"
          >
            <h3>Enquire About Training</h3>

            {fields.map((field) => (
              <div className="rpto-enquiry__field" key={field.name}>
                <label htmlFor={"rpto-enquiry-" + field.name}>
                  {field.label} <span aria-hidden="true">*</span>
                </label>

                {field.options ? (
                  <select
                    id={"rpto-enquiry-" + field.name}
                    name={field.name}
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select an option
                    </option>

                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={"rpto-enquiry-" + field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    maxLength={field.name === "phone" ? 10 : 254}
                    inputMode={
                      field.name === "phone" ? "numeric" : undefined
                    }
                    pattern={
                      field.name === "phone"
                        ? "[6-9][0-9]{9}"
                        : undefined
                    }
                    required
                  />
                )}
              </div>
            ))}

            <p id="rpto-enquiry-status" className="rpto-enquiry__notice">
              Online enquiry submission is not enabled yet. These details
              are not sent or saved. Please call or email the Help Desk.
            </p>

            <button
              type="submit"
              className="rpto-enquiry__submit"
              disabled
              aria-describedby="rpto-enquiry-status"
            >
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </dialog>,
    document.body
  );
}
