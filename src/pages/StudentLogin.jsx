import { useState } from "react";
import { Link } from "react-router-dom";
import { portalFeatures } from "../data/siteData";
import FormField from "../components/FormField";
import "../styles/forms.css";
import "./StudentLogin.css";

export default function StudentLogin() {
  const [values, setValues] = useState({ userId: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (!values.userId.trim()) found.userId = "Please enter your register number or email.";
    if (values.password.length < 6) found.password = "Password must be at least 6 characters.";
    setErrors(found);

    const firstError = Object.keys(found)[0];
    if (firstError) {
      setNotice("");
      document.getElementById(firstError)?.focus();
      return;
    }
    setNotice("The student portal is under development. Login will be enabled once the portal goes live.");
  };

  return (
    <section className="page-section page-section--soft">
      <div className="container">
        <div className="login-card">
          <aside className="login-card__side">
            <h2>Student Portal</h2>
            <p>Log in to access your RPTO training dashboard.</p>
            <ul>
              {portalFeatures.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p className="login-card__new">
              New here? <Link to="/enroll">Enroll now</Link>
            </p>
          </aside>

          <form className="login-card__form" onSubmit={handleSubmit} noValidate>
            <h2>Student Login</h2>

            <FormField label="Register Number / Email" name="userId" error={errors.userId} required>
              <input type="text" autoComplete="username" {...bind("userId")} />
            </FormField>

            <FormField label="Password" name="password" error={errors.password} required>
              <div className="password-wrap">
                <input type={showPassword ? "text" : "password"} autoComplete="current-password" {...bind("password")} />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </FormField>

            <div className="login-row">
              <label className="check">
                <input type="checkbox" name="remember" checked={values.remember} onChange={handleChange} />
                Remember me
              </label>
              <a href="#help-desk">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn--block">Login</button>

            {notice && <p className="form-notice" role="status">{notice}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}