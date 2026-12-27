import { Link } from "react-router-dom";
import { footerContact, footerColumns } from "../data/siteData";
import "./Footer.css";

function FooterLink({ link }) {
  if (link.to) return <Link to={link.to}>{link.label}</Link>;
  const external = link.href.startsWith("http");
  return (
    <a href={link.href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {link.label}
    </a>
  );
}

export default function Footer() {
  const { emails, phone, phoneHref, fax, address } = footerContact;

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__contact">
          <p>
            E-mail:{" "}
            {emails.map((mail, i) => (
              <span key={mail}>
                <a href={`mailto:${mail}`}>{mail}</a>
                {i < emails.length - 1 && ", "}
              </span>
            ))}
          </p>
          <p>Telephone: <a href={`tel:${phoneHref}`}>{phone}</a></p>
          <p>Fax: {fax}</p>

          <div className="site-footer__location">
            <img
              src="/images/ksrct-seal.png"
              alt="K.S.Rangasamy College of Technology seal"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <div>
              <h3>Location:</h3>
              <address>{address}</address>
            </div>
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h3 className="site-footer__heading">{col.title}</h3>
            <ul className="site-footer__links">
              {col.links.map((link) => (
                <li key={link.label}><FooterLink link={link} /></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <span>&copy; {new Date().getFullYear()} K.S.Rangasamy College of Technology. All rights reserved.</span>
          <span>RPTO &middot; 5 TN Air Sqn Tech NCC</span>
        </div>
      </div>
    </footer>
  );
}
