import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import BrandScript, { BRAND_MARK_SRC } from "./BrandScript";
import { useSiteContent } from "../context/SiteContentContext";
import { familyAddress, otherFamilySites } from "../lib/family";

const telHref = (phone = "") => `tel:${phone.replace(/[^+\d]/g, "")}`;
const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href);

function FooterLink({ href, children, className = "kf-link" }) {
  if (isExternal(href)) {
    const web = href.startsWith("http");
    return (
      <a className={className} href={href} target={web ? "_blank" : undefined} rel={web ? "noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return <Link className={className} to={href}>{children}</Link>;
}

function splitHeadline(text) {
  // "Ready to start your skin journey?" → lead "Ready to start", accent "your skin journey?"
  const words = text.trim().split(/\s+/);
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export default function Footer() {
  const { sharedSettings, contactDetails, footerContent } = useSiteContent();
  const { brand } = sharedSettings;
  const [lead, accent] = splitHeadline(footerContent.ctaLabel);

  return (
    <footer className="kf">
      <div className="kf-sky" aria-hidden="true" />
      <div className="kf-glow" aria-hidden="true" />

      <section className="kf-cta">
        <p className="kf-eyebrow">Book a consultation</p>
        <h2 className="kf-cta-title">
          {lead} <em>{accent}</em>
        </h2>
        <div className="kf-cta-actions">
          <Link to="/contact" className="kf-btn kf-btn--solid">
            Get in touch <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {contactDetails.phone ? (
            <a href={telHref(contactDetails.phone)} className="kf-btn kf-btn--ghost">
              <Phone size={15} aria-hidden="true" /> {contactDetails.phone}
            </a>
          ) : null}
        </div>
      </section>

      <div className="kf-grid">
        <div className="kf-brand">
          <Link to="/" className="kf-brand-mark" aria-label={`${brand.name} home`}>
            <img src={BRAND_MARK_SRC} alt="" />
            <span>
              <strong>{brand.scriptLabel}</strong>
              <small>{brand.stackTop} {brand.stackBottom}</small>
            </span>
          </Link>
          <p className="kf-tagline">{footerContent.tagline.replace(/\n/g, " ")}</p>
          {contactDetails.socialUrl ? (
            <FooterLink href={contactDetails.socialUrl} className="kf-social">
              {contactDetails.socialLabel} <ArrowUpRight size={14} aria-hidden="true" />
            </FooterLink>
          ) : null}
        </div>

        <nav className="kf-col" aria-label={footerContent.navigateHeading}>
          <h3>{footerContent.navigateHeading}</h3>
          <ul>
            {footerContent.navigationLinks.map(({ label, href }) => (
              <li key={`${label}-${href}`}><FooterLink href={href}>{label}</FooterLink></li>
            ))}
          </ul>
        </nav>

        <nav className="kf-col" aria-label={footerContent.treatmentsHeading}>
          <h3>{footerContent.treatmentsHeading}</h3>
          <ul>
            {footerContent.treatmentLinks.map(({ label, href }) => (
              <li key={`${label}-${href}`}><FooterLink href={href}>{label}</FooterLink></li>
            ))}
          </ul>
        </nav>

        <div className="kf-col kf-visit">
          <h3>{footerContent.contactHeading}</h3>
          <ul>
            <li><MapPin size={15} aria-hidden="true" /><span>{contactDetails.location}</span></li>
            <li><Clock size={15} aria-hidden="true" /><span>{contactDetails.hours.replace(/\n/g, " · ")}</span></li>
            <li><Mail size={15} aria-hidden="true" /><FooterLink href={`mailto:${contactDetails.email}`}>{contactDetails.email}</FooterLink></li>
            <li><Phone size={15} aria-hidden="true" /><FooterLink href={telHref(contactDetails.phone)}>{contactDetails.phone}</FooterLink></li>
          </ul>
        </div>
      </div>

      <section className="kf-family" aria-labelledby="kf-family-heading">
        <div className="kf-family-head">
          <p className="kf-family-eyebrow">Under one roof</p>
          <h3 id="kf-family-heading">Also at Latham Gateway</h3>
          <p className="kf-family-lede">Two more places in our building, each with its own website.</p>
          <a
            className="kf-family-address"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(familyAddress)}`}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={14} aria-hidden="true" /> {familyAddress}
          </a>
        </div>
        <div className="kf-family-cards">
          {otherFamilySites("kiki").map((s) => (
            <a key={s.id} href={s.url} className="kf-family-card" style={{ "--fam": s.accent, "--tint": s.tint }}>
              <span className={`kf-family-plate kf-family-plate--${s.logoWide ? "wide" : "mark"}`}>
                {s.logoWide ? (
                  <img src={s.logo} alt={s.name} loading="lazy" />
                ) : (
                  <>
                    <img src={s.logo} alt="" loading="lazy" />
                    <strong>{s.name}</strong>
                  </>
                )}
              </span>
              <span className="kf-family-body">
                <small>{s.kind}</small>
                <span>{s.blurb}</span>
              </span>
              <span className="kf-family-foot">
                Visit website
                <span className="kf-family-arrow"><ArrowUpRight size={16} aria-hidden="true" /></span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <div className="kf-wordmark" aria-hidden="true">
        <BrandScript label={brand.scriptLabel} />
      </div>

      <div className="kf-bottom">
        <span>{footerContent.copyright}</span>
        <nav aria-label="Legal">
          {footerContent.legalLinks.map(({ label, href }) => (
            <FooterLink key={`${label}-${href}`} href={href}>{label}</FooterLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
