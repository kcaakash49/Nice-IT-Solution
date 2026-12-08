import { Building2, Cable, Code2, MapPin, Network, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { business, contactPath, divisions, mapUrl } from "../content/site";
import { paths } from "../router/paths";

const customers = [
  { icon: Building2, title: "Businesses and offices", body: "Websites, applications, office networks and IP camera systems designed around how staff and customers use them." },
  { icon: Network, title: "ISPs and network operators", body: "Fiber cables, passive components and network equipment for new service areas, capacity upgrades and maintenance." },
  { icon: Wrench, title: "Installers and project teams", body: "Equipment sourcing, compatibility checks and help preparing a bill of materials for a project quote." },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="shell subpage-hero" data-reveal-group>
        <div data-reveal="left">
          <p className="eyebrow"><MapPin size={17} aria-hidden="true" /> Based in Tilottama, Rupandehi</p>
          <h1>About Nice IT Solution.</h1>
          <p>Nice IT Solution provides fiber-to-the-home (FTTH) products, network deployment support and business IT services from our office in Tilottama, Nepal.</p>
          <Link className="button button-primary" to={paths.contact}>Meet us in Rupandehi</Link>
        </div>
        <img data-reveal="right" src={divisions.it.image} alt="" width={1280} height={960} fetchPriority="high" />
      </section>

      <section className="shell about-story content-section" data-reveal-group>
        <div className="section-heading" data-reveal="left"><h2>FTTH and IT solutions since 2022.</h2></div>
        <div data-reveal="right">
          <p>We work with businesses, internet service providers and installation teams across Nepal. We help each customer define the work, review the systems or equipment they already use, and plan what they’ll need for a new installation, an upgrade or ongoing support.</p>
          <p>For FTTH projects, we supply fiber optic cables, passive components, optical line terminals, subscriber equipment and installation tools. We help customers prepare equipment lists, review compatibility with existing networks and specify the materials needed from the headend to the subscriber connection.</p>
          <p>Our IT services cover website and Android app development, web hosting, database management, office networking, IP camera installation and technical support. We work with customers to agree on what the system needs to do, how it will fit into their day-to-day operations, and who will maintain it after launch or installation.</p>
        </div>
      </section>

      <section className="section-band">
        <div className="shell content-section">
          <div className="section-heading" data-reveal="left"><h2>Who we work with.</h2></div>
          <div className="scenario-grid" data-reveal-group>
            {customers.map(({ icon: Icon, title, body }) => (
              <article key={title} data-reveal="up"><Icon size={26} aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell content-section">
        <div className="section-heading" data-reveal="left"><h2>How we can help.</h2></div>
        <div className="about-links" data-reveal-group>
          <article data-reveal="left">
            <span className="service-icon"><Code2 size={22} aria-hidden="true" /></span>
            <h3>IT Services</h3>
            <p>Get help planning and delivering websites, software, hosting, cameras and office networks.</p>
            <Link className="text-link" to={contactPath(divisions.it.label)}>Discuss an IT project</Link>
          </article>
          <article data-reveal="right">
            <span className="service-icon"><Cable size={22} aria-hidden="true" /></span>
            <h3>FTTH Products &amp; Services</h3>
            <p>Source equipment for the headend, distribution network and subscriber connection.</p>
            <Link className="text-link" to={contactPath(divisions.ftth.label)}>Ask about fiber equipment</Link>
          </article>
        </div>
      </section>

      <section className="shell about-location" data-reveal="up">
        <MapPin size={27} aria-hidden="true" />
        <div><h2>Visit us in Tilottama.</h2><p>{business.address} · {business.hours}</p></div>
        <a className="button button-outline" href={mapUrl} target="_blank" rel="noreferrer">View on Google Maps</a>
      </section>
    </div>
  );
}
