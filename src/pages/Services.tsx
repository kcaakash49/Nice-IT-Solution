import { Cable, Check, ClipboardList, Layers3, Network, SquareCode } from "lucide-react";
import { Link, useRouteLoaderData } from "react-router-dom";
import { FiberPlanning, FiberQuoteGuide, ProjectProcess, ServiceFAQ } from "../components/DivisionContent";
import ProductCatalog from "../components/FTTHProductSection";
import { fiberQuestions, itQuestions, itServices } from "../content/services";
import { contactPath, divisions, fiberProcurement, fiberService } from "../content/site";
import type { loadServices } from "../router/MainRouter";

export default function Services() {
  const data = useRouteLoaderData<typeof loadServices>("services");
  if (!data) return null;

  return data.division === "ftth" ? (
    <div className="division division-ftth service-page">
      <div className="shell subpage-hero" data-reveal-group>
        <div data-reveal="left">
          <p className="eyebrow"><Network size={18} aria-hidden="true" /> FTTH Products &amp; Services</p>
          <h1>Equip the entire fiber rollout.</h1>
          <p>Find components for the headend, the distribution network and the subscriber connection. Bring your equipment list or ask us to help define it.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#products">Browse the catalog</a>
            <Link className="button button-outline" to={contactPath(fiberProcurement)}>Request a quote</Link>
          </div>
        </div>
        <img data-reveal="right" src={divisions.ftth.image} alt="" width={1280} height={960} fetchPriority="high" />
      </div>
      <nav className="shell section-nav" data-reveal="up" aria-label="FTTH service sections">
        <a href="#products">Product catalog</a><a href="#deployment">Deployment support</a><a href="#fiber-planning">Network planning</a><a href="#quote-guide">Quote checklist</a><a href="#faq">Ordering questions</a>
      </nav>
      <ProductCatalog products={data.products} />
      <section className="shell fiber-deploy" id="deployment" data-reveal="left">
        <span className="service-icon"><Cable size={25} aria-hidden="true" /></span>
        <div>
          <h2>FTTH deployment support.</h2>
          <p>Discuss a new build, a capacity extension or replacement equipment. We can review the proposed route, the split and termination points, and compatibility with installed equipment before you finalize your equipment list.</p>
        </div>
        <Link className="button button-outline" to={contactPath(fiberService)}>Discuss your deployment</Link>
      </section>
      <FiberPlanning catalogOnPage />
      <FiberQuoteGuide />
      <ServiceFAQ title="FTTH ordering questions" questions={fiberQuestions} />
    </div>
  ) : (
    <div className="division division-it service-page">
      <div className="shell subpage-hero" data-reveal-group>
        <div data-reveal="left">
          <p className="eyebrow"><SquareCode size={18} aria-hidden="true" /> IT Services</p>
          <h1>Find the right help for your project.</h1>
          <p>See what goes into building a website, setting up a network or installing cameras. Tell us which parts you need help with.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">Find a service</a>
            <Link className="button button-outline" to={contactPath(divisions.it.label)}>Discuss a project</Link>
          </div>
        </div>
        <img data-reveal="right" src={divisions.it.image} alt="" width={1280} height={960} fetchPriority="high" />
      </div>
      <nav className="shell section-nav" data-reveal="up" aria-label="IT service sections">
        {itServices.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
      </nav>
      <section className="shell content-section service-detail-section" id="services">
        <div className="section-heading" data-reveal="left">
          <h2>IT services in detail.</h2>
          <p>Use the scope and briefing guidance below to prepare for a conversation.</p>
        </div>
        {itServices.map(({ id, title, details, deliverables, fit, brief, icon: Icon }) => (
          <article className="service-detail-row" key={id} id={id} data-reveal-group>
            <div className="service-detail-overview" data-reveal="left">
              <span className="service-icon"><Icon size={24} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{details}</p>
              <p className="service-fit"><Layers3 size={18} aria-hidden="true" />{fit}</p>
            </div>
            <div className="service-detail-scope" data-reveal="right">
              <h4>What we can cover</h4>
              <ul>
                {deliverables.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}
              </ul>
              <div className="service-brief"><ClipboardList size={18} aria-hidden="true" /><p>{brief}</p></div>
              <Link className="button button-outline" to={contactPath(title)}>Inquire about {title}</Link>
            </div>
          </article>
        ))}
      </section>
      <ProjectProcess />
      <ServiceFAQ title="IT project questions" questions={itQuestions} />
    </div>
  );
}
