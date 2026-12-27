export default function FormField({ label, name, error, required, full, children }) {
  return (
    <div className={`field${full ? " field--full" : ""}${error ? " has-error" : ""}`}>
      <label htmlFor={name}>
        {label}
        {required && <span className="req" aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && <p className="field__error" id={`${name}-error`}>{error}</p>}
    </div>
  );
}
