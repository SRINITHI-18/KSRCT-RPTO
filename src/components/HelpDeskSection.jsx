import useSheetSubmission from "../hooks/useSheetSubmission.js";
import "../styles/submission.css";
import { useState } from "react";
import { footerContact } from "../data/siteData.js";
import "./HelpDeskSection.css";

const HELP_DESK_CONTACT = {
  phone: "+91 98949 53153",
  phoneLink: "tel:+919894953153",
  mapUrl: "https://maps.app.goo.gl/ZjNcMF6DTTJfK5nv9",
};

const COURSES = [
  "Small Category",
  "Medium Category",
  "Small & Medium Category",
];

const EMPTY_HELPDESK = {
  name: "",
  email: "",
  phone: "",
  course: "Small Category",
  location: "",
  message: "",
};

const fields = [
  {
    name: "name",
    label: "Your Name",
    type: "text",
    placeholder: "Your Name",
    autoComplete: "name",
    maxLength: 120,
    required: true,
  },
  {
    name: "email",
    label: "Your Email",
    type: "email",
    placeholder: "Your Email",
    autoComplete: "email",
    maxLength: 254,
    required: true,
  },
  {
    name: "phone",
    label: "Your 10-digit Indian Mobile Number",
    type: "tel",
    placeholder: "Your Phone",
    autoComplete: "tel-national",
    maxLength: 10,
    required: true,
  },
  {
    name: "course",
    label: "Select Course",
    options: COURSES,
    visibleLabel: true,
    required: true,
  },
  {
    name: "location",
    label: "Your Location",
    type: "text",
    placeholder: "Ex: Tiruchengode, Salem...",
    autoComplete: "address-level2",
    maxLength: 150,
    visibleLabel: true,
    required: true,
  },
  {
    name: "message",
    label: "Your Message (optional)",
    type: "textarea",
    placeholder: "Your Message",
    maxLength: 2000,
  },
];

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!/^[6-9]\d{9}$/.test(values.phone)) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  if (!COURSES.includes(values.course)) {
    errors.course = "Please select a course.";
  }

  if (!values.location.trim()) {
    errors.location = "Please enter your location.";
  }

  return errors;
}

export default function HelpDeskSection() {
  const [values, setValues] = useState(EMPTY_HELPDESK);
  const [errors, setErrors] = useState({});
  const sheet = useSheetSubmission("helpdesk");

  const emails = Array.isArray(footerContact?.emails)
    ? footerContact.emails
    : [];

  function handleChange(event) {
    const { name, value } = event.target;

    const nextValue = name === "phone"
      ? value.replace(/\D/g, "").slice(0, 10)
      : value;

    setValues((current) => ({
      ...current,
      [name]: nextValue,
    }));

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }));
  }

  function handleBlur(event) {
    const name = event.target.name;
    const found = validate(values);

    setErrors((current) => ({
      ...current,
      [name]: found[name],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sheet.pending) return;

    if (!sheet.locked) {
      const found = validate(values);
      setErrors(found);

      const firstError = Object.keys(found)[0];

      if (firstError) {
        document.getElementById("helpdesk-" + firstError)?.focus();
        return;
      }
    }

    await sheet.send(values);
  }

  

  function renderField(field) {
    const id = "helpdesk-" + field.name;
    const error = errors[field.name];

    const common = {
      id,
      name: field.name,
      value: values[field.name],
      disabled: sheet.locked,
      onChange: handleChange,
      onBlur: handleBlur,
      required: Boolean(field.required),
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? id + "-error" : undefined,
    };

    let control;

    if (field.options) {
      control = (
        <select {...common}>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    } else if (field.type === "textarea") {
      control = (
        <textarea
          {...common}
          rows={5}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
        />
      );
    } else {
      const input = (
        <input
          {...common}
          type={field.type}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          maxLength={field.maxLength}
          inputMode={field.name === "phone" ? "numeric" : undefined}
        />
      );

      control = field.name === "phone" ? (
        <div className={`helpdesk-phone-wrap${error ? " is-invalid" : ""}`}>
          <span className="helpdesk-phone-prefix" aria-hidden="true">
            &#127470;&#127475; +91
          </span>
          {input}
        </div>
      ) : input;
    }

    return (
      <div className="helpdesk-field" key={field.name}>
        <label
          htmlFor={id}
          className={
            field.visibleLabel ? "helpdesk-label" : "helpdesk-sr-only"
          }
        >
          {field.label}
          {field.required && <span aria-hidden="true"> *</span>}
        </label>

        {control}

        {error && (
          <span className="helpdesk-error" id={id + "-error"}>
            {error}
          </span>
        )}
      </div>
    );
  }

  return (
    <section
      id="help-desk"
      className="helpdesk-block"
      aria-labelledby="helpdesk-title"
    >
      <div className="container">
        <div className="helpdesk-card">
          <header className="helpdesk-header">
            <h2 id="helpdesk-title" className="helpdesk-title">
              Need a hand?
            </h2>
            <p className="helpdesk-sub">Send Request for Call Back</p>
          </header>

          <div className="helpdesk-layout">
            {sheet.receipt ? (
              <div className="rpto-sheet-success" role="status">
                <h3>Request saved</h3>
                <p>
                  Thank you, <strong>{values.name}</strong>.
                  Your enquiry has been recorded for review.
                </p>
                <p>
                  Reference:{" "}
                  <strong className="rpto-sheet-reference">
                    {sheet.receipt.reference}
                  </strong>
                </p>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    if (sheet.reset()) {
                      setValues(EMPTY_HELPDESK);
                      setErrors({});
                    }
                  }}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form
              className="helpdesk-form"
              onSubmit={handleSubmit} aria-busy={sheet.pending}
              noValidate
              aria-describedby="helpdesk-submit-notice"
            >
              {fields.map(renderField)}

              <p
                id="helpdesk-submit-notice"
                className="helpdesk-submit-notice"
              >
                Submitted details are saved in a restricted Google Sheet
                so RPTO staff can review your enquiry and contact you.
                Please do not include passport or Aadhaar numbers.
              </p>

              {sheet.error && (
                <p className="rpto-sheet-error" role="alert">
                  {sheet.error}
                </p>
              )}

              <div className="helpdesk-actions">
                <button
                  type="submit"
                  className="btn btn--helpdesk"
                  disabled={sheet.pending}
                  aria-describedby="helpdesk-submit-notice"
                >
                  {sheet.pending
                    ? "Sending..."
                    : sheet.locked
                    ? "Retry Request"
                    : "Send Request"}
                </button>
              </div>
            </form>
            )}

            <aside
              className="helpdesk-contact"
              aria-labelledby="helpdesk-contact-heading"
            >
              <h3 id="helpdesk-contact-heading">
                OR CALL US NOW!
              </h3>

              <a
                className="helpdesk-contact-phone"
                href={HELP_DESK_CONTACT.phoneLink}
              >
                {HELP_DESK_CONTACT.phone}
              </a>

              <p className="helpdesk-contact-message">
                For training and enrollment enquiries, contact the
                KSRCT RPTO Help Desk.
              </p>

              <a
                className="helpdesk-map-link"
                href={HELP_DESK_CONTACT.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View our location on Google Maps in a new tab"
              >
                <span className="helpdesk-map-icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    focusable="false"
                  >
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>View on Google Maps</span>
              </a>

              <div className="helpdesk-contact-details">
                {emails.length > 0 && (
                  <>
                    <h4>Email</h4>
                    <div className="helpdesk-contact-emails">
                      {emails.map((email) => (
                        <a key={email} href={"mailto:" + email}>
                          {email}
                        </a>
                      ))}
                    </div>
                  </>
                )}

                {footerContact?.address && (
                  <>
                    <h4>Location</h4>
                    <address>{footerContact.address}</address>
                  </>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}