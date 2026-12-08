import { Check, ChevronDown, ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";
import { fiberQuoteChecklist, fiberStages, itProcess } from "../content/services";
import { contactPath, fiberCatalogPath, fiberProcurement } from "../content/site";
import { paths } from "../router/paths";

export function ProjectProcess() {
  return (
    <section className="section-band process-band" id="process">
      <span className="section-watermark" aria-hidden="true">PLAN. BUILD. SUPPORT.</span>
      <div className="shell content-section">
        <div className="section-heading" data-reveal="left">
          <h2>From first conversation to handover.</h2>
          <p>Know what to expect at each stage of an IT project.</p>
        </div>
        <ol className="process-grid" data-reveal-group>
          {itProcess.map(({ title, body }, index) => (
            <li key={title} data-reveal="up">
              <span className="process-index" aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3><p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FiberPlanning({ catalogOnPage = false }: { catalogOnPage?: boolean }) {
  return (
    <section className="section-band fiber-planning" id="fiber-planning">
      <span className="section-watermark" aria-hidden="true">FIBER TO THE HOME</span>
      <div className="shell content-section">
        <div className="section-heading" data-reveal="left">
          <h2>Plan the network, one stage at a time.</h2>
          <p>Work from the headend to the subscriber to build a more complete equipment list.</p>
        </div>
        <div className="process-grid" data-reveal-group>
          {fiberStages.map(({ title, body, category }, index) => (
            <article key={title} data-reveal="up">
              <span className="process-index" aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3><p>{body}</p>
              <Link className="text-link" onClick={catalogOnPage ? () => document.getElementById("products")?.scrollIntoView() : undefined} to={fiberCatalogPath({ category })}>See related equipment</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FiberQuoteGuide() {
  return (
    <section className="shell quote-guide" id="quote-guide" data-reveal-group>
      <div className="quote-copy" data-reveal="left">
        <span className="service-icon"><ClipboardList size={24} aria-hidden="true" /></span>
        <h2>Send a list. Get a quote for the whole project.</h2>
        <p>Share a bill of materials, or start with the parts you already know. Include existing equipment if the new parts need to work with it.</p>
        <Link className="button button-primary" to={contactPath(fiberProcurement)}>Request a project quote</Link>
      </div>
      <ul className="quote-checklist" data-reveal="right">
        {fiberQuoteChecklist.map((item) => <li key={item}><Check size={19} aria-hidden="true" />{item}</li>)}
      </ul>
    </section>
  );
}

export function ServiceFAQ({ title, questions }: { title: string; questions: readonly { question: string; answer: string }[] }) {
  return (
    <section className="shell faq-layout content-section" id="faq">
      <div className="section-heading" data-reveal="left">
        <h2>{title}</h2>
        <p>Still have a question? <Link className="text-link" to={paths.contact}>Contact our team.</Link></p>
      </div>
      <div className="faq-list" data-reveal-group>
        {questions.map(({ question, answer }) => (
          <details key={question} data-reveal="right">
            <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
