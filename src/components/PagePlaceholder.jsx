export default function PagePlaceholder({ title, note }) {
  return (
    <section className="page-placeholder container">
      <h2>{title}</h2>
      <p>{note ?? "Content for this page will be added once the details are confirmed."}</p>
    </section>
  );
}
