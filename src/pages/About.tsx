import { Building2, Cable, Code2, MapPin, Network, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { business, contactPath, divisions, mapUrl } from "../content/site";
import { paths } from "../router/paths";

const customers = [
  { icon: Building2, title: "Businesses and offices", body: "A better business website, reliable office connectivity, hosting or a camera setup planned around the site." },
  { icon: Network, title: "ISPs and network operators", body: "Fiber cables, passive components and active equipment for new service areas, upgrades and replenishment." },
  { icon: Wrench, title: "Installers and project teams", body: "Help prepare an equipment list, check compatibility and group items into one project inquiry." },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="shell subpage-hero" data-reveal-group>
        <div data-reveal="left">
          <p className="eyebrow"><MapPin size={17} aria-hidden="true" /> Based in Tilottama, Rupandehi</p>
          <h1>About Nice IT Solution.</h1>
          <p>We help businesses build and maintain their technology, and help fiber teams source equipment for the networks they deploy.</p>
          <Link className="button button-primary" to={paths.contact}>Meet us in Rupandehi</Link>
        </div>
        <img data-reveal="right" src={divisions.it.image} alt="" width={1280} height={960} fetchPriority="high" />
      </section>

      <section className="shell about-story content-section" data-reveal-group>
        <div className="section-heading" data-reveal="left"><h2>From fiber supply to business IT.</h2></div>
        <div data-reveal="right">
          <p>Nice IT Solution started in 2022 as a networking equipment supplier for installers, internet service providers and businesses in Nepal.</p>
          <p>As our customers’ needs grew, we added web and app development, hosting, surveillance and technical support alongside our fiber catalog. Today we can discuss both what a network needs and the technology that runs on it.</p>
        </div>
      </section>

      <section className="section-band">
        <div className="shell content-section">
          <div className="section-heading" data-reveal="left"><h2>Who we work with.</h2><p>Tell us about the site, system or rollout you’re planning. These are common starting points.</p></div>
          <div className="scenario-grid" data-reveal-group>
            {customers.map(({ icon: Icon, title, body }) => (
              <article key={title} data-reveal="up"><Icon size={26} aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell content-section">
        <div className="section-heading" data-reveal="left"><h2>One team, two areas of work.</h2></div>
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
        <a className="button button-outline" href={mapUrl} target="_blank" rel="noreferrer">Get directions</a>
      </section>
    </div>
  );
}
