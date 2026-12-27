import useSheetSubmission from "../hooks/useSheetSubmission.js";
import "../styles/submission.css";
import { useState } from "react";
import {
  classOptions,
  genderOptions,
  whenJoinOptions,
  qualificationOptions,
  hostelOptions,
  enrollSteps,
  requiredDocuments,
  HELP_DESK_URL,
} from "../data/siteData";
import FormField from "../components/FormField";
import "../styles/forms.css";
import "./Enroll.css";

/* 
  👉 Submission settings are now stored privately in .env.local.
*/


const EMPTY = {
  droneClass: "",
  firstName: "",
  lastName: "",
  gender: "",
  dob: "",
  phone: "",
  email: "",
  whenJoin: "",
  address: "",
  qualification: "",
  hostel: "",
};

function getAge(dob) {
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function validate(v) {
  const e = {};
  if (!v.droneClass) e.droneClass = "Please select a Class / Course.";
  if (!v.firstName.trim()) e.firstName = "Please enter your First Name.";
  if (!v.gender) e.gender = "Please select your Gender.";
  if (!v.dob) e.dob = "Please select your Date of Birth.";
  else if (getAge(v.dob) < 18) e.dob = "Applicant must be at least 18 years old.";
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = "Please enter a valid 10-digit mobile number.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (!v.whenJoin) e.whenJoin = "Please select when you plan to join.";
  if (!v.address.trim()) e.address = "Please enter your full address.";
  if (!v.qualification) e.qualification = "Please select your qualification.";
  if (!v.hostel) e.hostel = "Please select Hostel requirement.";
  return e;
}

export default function Enroll() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const sheet = useSheetSubmission("enrollment");
  const loading = sheet.pending;
  const submitted = Boolean(sheet.receipt);
  const submitError = sheet.error;

  const handleChange = (e) => {
    const { name, value } = e.target;
    let val = value;
    if (name === "phone") val = value.replace(/\D/g, "");
    setValues((v) => ({ ...v, [name]: val }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    disabled: sheet.locked,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!sheet.locked) {
      const found = validate(values);
      setErrors(found);

      const firstError = Object.keys(found)[0];

      if (firstError) {
        document.getElementById(firstError)?.focus();
        return;
      }
    }

    await sheet.send(values);
  };

  const reset = () => {
    if (!sheet.reset()) return;
    setValues(EMPTY);
    setErrors({});
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="page-section">
      <div className="container">
        <p className="eyebrow">Enrollment</p>
        <h2 className="section-title">Online <span>Registration Form</span></h2>

        <ol className="enroll-steps">
          {enrollSteps.map((s, i) => (
            <li key={s.title} className="enroll-step">
              <span className="enroll-step__no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="enroll-layout">
          {submitted ? (
            <div className="form-card form-success" role="status">
              <div className="form-success__icon" aria-hidden="true">&#10003;</div>
              <h3>Thank you, {values.firstName}!</h3>
              <p>
                Your registration for <strong>{values.droneClass}</strong>
                {" "}has been saved for review.
              </p>
              <p>
                Reference:{" "}
                <strong className="rpto-sheet-reference">
                  {sheet.receipt?.reference}
                </strong>
              </p>
              <p>This acknowledgement does not confirm admission.</p>
              <button type="button" className="btn" onClick={reset}>Submit another registration</button>
            </div>
          ) : (
            <form className="form-card enroll-card" onSubmit={handleSubmit} aria-busy={loading} noValidate>
              <div className="enroll-card__header">
                <h3>Basic Details</h3>
              </div>

              {submitError && <p className="form-notice" style={{ background: "#fde8e8", borderColor: "#e53e3e", margin: "1rem" }}>{submitError}</p>}

              <p className="rpto-sheet-note">
                Submitted details are recorded in a restricted Google Sheet
                so authorised RPTO staff can review your application and
                contact you about training.
              </p>

              <div className="form-grid enroll-grid">
                <FormField label="Class" name="droneClass" error={errors.droneClass} required>
                  <select {...bind("droneClass")}>
                    <option value="">Select</option>
                    {classOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </FormField>

                <FormField label="First Name" name="firstName" error={errors.firstName} required>
                  <input type="text" placeholder="First Name" autoComplete="given-name" {...bind("firstName")} />
                </FormField>

                <FormField label="Last Name" name="lastName">
                  <input type="text" placeholder="Last Name" autoComplete="family-name" {...bind("lastName")} />
                </FormField>

                <FormField label="Gender" name="gender" error={errors.gender} required>
                  <select {...bind("gender")}>
                    <option value="">Select</option>
                    {genderOptions.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </FormField>

                <FormField label="Date of Birth" name="dob" error={errors.dob} required>
                  <input type="date" max={today} {...bind("dob")} />
                </FormField>

                <FormField label="Mobile Number" name="phone" error={errors.phone} required>
                  <input type="tel" inputMode="numeric" maxLength={10} placeholder="10-digit number" autoComplete="tel" {...bind("phone")} />
                </FormField>

                <FormField label="Email" name="email" error={errors.email} required>
                  <input type="email" placeholder="example@email.com" autoComplete="email" {...bind("email")} />
                </FormField>

                <FormField label="When you Join?" name="whenJoin" error={errors.whenJoin} required>
                  <select {...bind("whenJoin")}>
                    <option value="">Select Option</option>
                    {whenJoinOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </FormField>

                <FormField label="Qualification" name="qualification" error={errors.qualification} required>
                  <select {...bind("qualification")}>
                    <option value="">Select</option>
                    {qualificationOptions.map((q) => <option key={q} value={q}>{q}</option>)}
                  </select>
                </FormField>

                <FormField label="Address" name="address" error={errors.address} required full>
                  <textarea rows={3} placeholder="Permanent / Communication Address with Pincode" {...bind("address")} />
                </FormField>

                <FormField label="Hostel" name="hostel" error={errors.hostel} required>
                  <select {...bind("hostel")}>
                    <option value="">Select</option>
                    {hostelOptions.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                </FormField>
              </div>

              <div className="form-actions" style={{ padding: "0 1.5rem 1.5rem" }}>
                <button type="submit" className="btn btn--submit-brand" disabled={loading}>
                  {loading ? "Submitting..." : sheet.locked ? "Retry Submission" : "Submit"}
                </button>
                <button type="button" className="btn btn--ghost" onClick={reset} disabled={sheet.locked}>Clear</button>
              </div>
            </form>
          )}

          <aside className="info-card">
            <h3>Eligibility</h3>
            <ul>
              <li>18 years of age or above</li>
              <li>Passed 10th class or equivalent</li>
            </ul>

            <h3>Documents Required</h3>
            <ul>
              {requiredDocuments.map((d) => <li key={d}>{d}</li>)}
            </ul>

            <h3>Need help?</h3>
            <p>
              Have questions before enrolling?{" "}
              <a href={HELP_DESK_URL} target="_blank" rel="noopener noreferrer">Contact the Help Desk</a>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}