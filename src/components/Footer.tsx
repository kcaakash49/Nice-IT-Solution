import { ChevronUp, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { business, contactPath, fiberCatalogPath, fiberProcurement, mapUrl, type Division } from "../content/site";
import { paths } from "../router/paths";
import { Brand } from "./NavBar";

const socials = [
  { label: "Instagram", href: business.instagram, icon: FaInstagram },
  { label: "Facebook", href: business.facebook, icon: FaFacebookF },
  { label: "WhatsApp", href: business.whatsapp, icon: FaWhatsapp },
];

export default function Footer({ division }: { division: Division }) {
  const isFTTH = division === "ftth";
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-callout" data-reveal="left">
          <div>
            <h2>{isFTTH ? "Planning a fiber rollout?" : "Have an IT project in mind?"}</h2>
            <p>{isFTTH ? "Share your bill of materials, quantities and target date." : "Tell us what you need to build, upgrade or keep running."}</p>
          </div>
          <Link className="button footer-cta" to={contactPath(isFTTH ? fiberProcurement : "IT Services")}>
            {isFTTH ? "Request a project quote" : "Tell us about your project"}
          </Link>
        </div>

        <div className="footer-grid" data-reveal-group>
          <div className="footer-brand" data-reveal="up">
            <Brand />
            <p>IT services and fiber networking equipment from Tilottama, Rupandehi.</p>
            <div className="social-links">
              {socials.map(({ label, href, icon: Icon }) => (
                <a className="icon-button" key={label} href={href} aria-label={label} target="_blank" rel="noreferrer">
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer navigation" className="footer-links" data-reveal="up">
            <h2>Explore</h2>
            <Link to={paths.home}>Home</Link>
            <Link to={paths.services}>Services</Link>
            <Link to={paths.about}>About us</Link>
            <Link to={paths.contact}>Contact</Link>
          </nav>
          <nav aria-label="Popular service links" className="footer-links" data-reveal="up">
            <h2>{isFTTH ? "Fiber resources" : "Popular services"}</h2>
            {isFTTH ? <>
              <Link to={fiberCatalogPath()}>Product catalog</Link>
              <Link to={`${paths.services}?catalog=ftth#fiber-planning`}>Plan a rollout</Link>
              <Link to={`${paths.services}?catalog=ftth#faq`}>Ordering questions</Link>
            </> : <>
              <Link to={`${paths.services}#web-development`}>Web development</Link>
              <Link to={`${paths.services}#networking-it-support`}>Networking &amp; IT support</Link>
              <Link to={`${paths.services}#ip-camera-installation`}>IP camera installation</Link>
            </>}
          </nav>
          <address className="footer-links" data-reveal="up">
            <h2>Visit or contact us</h2>
            <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" />{business.address}</a>
            <a href={`tel:${business.mobile.replaceAll(" ", "")}`}><Phone size={16} aria-hidden="true" />{business.mobile}</a>
            <a href={`tel:${business.landline.replaceAll(" ", "")}`}><Phone size={16} aria-hidden="true" />{business.landline}</a>
            <a href={`mailto:${business.publicEmail}`}><Mail size={16} aria-hidden="true" />{business.publicEmail}</a>
            <span><Clock3 size={16} aria-hidden="true" />{business.hours}</span>
          </address>
        </div>

        <div className="footer-watermark" data-reveal="up" aria-hidden="true">NICE IT SOLUTION</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {business.name}</span>
          <a href="#top"><ChevronUp size={16} aria-hidden="true" /> Back to top</a>
        </div>
      </div>
    </footer>
  );
}
