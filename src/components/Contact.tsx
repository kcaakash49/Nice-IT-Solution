import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useLoaderData, useSearchParams } from "react-router-dom";
import type { Product } from "../content/products";
import { fiberQuoteChecklist, itServices } from "../content/services";
import { business, divisions, fiberProcurement, fiberService, mapUrl } from "../content/site";

const previousNames: Record<string, string> = { "Patch Cable": "Fiber Patch Cord", "Drop Wire": "FTTH Drop Cable", Router: "Wi-Fi Routers", Switch: "Network Switches" };

export default function ContactPage() {
  const [params] = useSearchParams();
  const products = useLoaderData<readonly Product[]>();
  const topics = [
    divisions.it.label,
    ...itServices.map(({ title }) => title),
    divisions.ftth.label,
    fiberService,
    fiberProcurement,
    ...products.map(({ title }) => title),
    "General inquiry",
  ];
  const rawTopic = params.get("topic");
  const requestedTopic = rawTopic && (previousNames[rawTopic] ?? rawTopic);
  const topic = topics.find((item) => item === requestedTopic) ?? "";

  return (
    <div className="shell inner-page contact-page">
      <div className="page-heading" data-reveal="left">
        <p className="eyebrow">Contact Nice IT Solution</p>
        <h1>Tell us what you need.</h1>
        <p>Bring a project idea, an equipment list, or an issue you want to solve. We’ll use those details to make the first conversation more useful.</p>
      </div>
      <div className="contact-grid" data-reveal-group>
        <InquiryForm key={topic} topic={topic} topics={topics} products={products} />
        <aside className="contact-info" data-reveal="right" aria-labelledby="contact-info-title">
          <h2 id="contact-info-title">Contact details</h2>
          <address>
            <div className="contact-detail">
              <span className="contact-icon"><MapPin size={20} aria-hidden="true" /></span>
              <div>
                <h3>Visit us</h3>
                <p>{business.address}</p>
                <a href={mapUrl} target="_blank" rel="noreferrer">View on Google Maps</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon"><Phone size={20} aria-hidden="true" /></span>
              <div>
                <h3>Call us</h3>
                <a href={`tel:${business.mobile.replaceAll(" ", "")}`}>{business.mobile}</a>
                <a href={`tel:${business.landline.replaceAll(" ", "")}`}>{business.landline}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon"><Mail size={20} aria-hidden="true" /></span>
              <div>
                <h3>Email us</h3>
                <a href={`mailto:${business.email}`}>{business.email}</a>
                <a href={`mailto:${business.publicEmail}`}>{business.publicEmail}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon"><Clock size={20} aria-hidden="true" /></span>
              <div><h3>Opening hours</h3><p>{business.hours}</p></div>
            </div>
          </address>
          <a className="button button-outline" href={business.whatsapp} target="_blank" rel="noreferrer">
            <FaWhatsapp size={18} aria-hidden="true" /> Chat on WhatsApp
          </a>
        </aside>
      </div>
      <section className="contact-prep">
        <div className="section-heading" data-reveal="left"><h2>What to share with us.</h2></div>
        <div className="about-links" data-reveal-group>
          <article data-reveal="left"><h3>For an IT project</h3><p>Tell us who will use the system, what you want it to do, whether you have anything in place today and when you need it.</p></article>
          <article data-reveal="right"><h3>For fiber equipment</h3><p>Send part numbers or required specifications, quantities, project location and target date. Mention any existing equipment it needs to work with.</p></article>
        </div>
      </section>
    </div>
  );
}

function InquiryForm({ topic, topics, products }: { topic: string; topics: string[]; products: readonly Product[] }) {
  const [selected, setSelected] = useState(topic);
  const service = itServices.find(({ title }) => title === selected);
  const product = products.find(({ title }) => title === selected);
  const requirements = product?.specify ?? (selected === fiberProcurement ? fiberQuoteChecklist : []);

  function prepareInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selectedTopic = String(data.get("topic"));
    const subject = `Inquiry about ${selectedTopic}`;
    const message = `Hello Nice IT Solution,\n\nTopic: ${selectedTopic}\n\n${data.get("message")}\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}`;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;

    if (submitter?.getAttribute("value") === "whatsapp") {
      window.open(`${business.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }
  }

  return (
    <form className="inquiry-form" data-reveal="left" onSubmit={prepareInquiry} aria-labelledby="inquiry-title">
      <h2 id="inquiry-title">Start an inquiry</h2>
      <div className="form-row">
        <label>Your name<input name="name" autoComplete="name" placeholder="Full name" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
      </div>
      <label>
        What can we help with?
        <select name="topic" value={selected} onChange={(event) => setSelected(event.target.value)} required>
          <option value="" disabled>Select a topic</option>
          {topics.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      {(service || requirements.length > 0) && <div className="inquiry-guidance" id="inquiry-guidance">
        <p>{service?.brief ?? "Include these details if you have them."}</p>
        {requirements.length > 0 && <ul>{requirements.map((item) => <li key={item}>{item}</li>)}</ul>}
      </div>}
      <label>
        Your message
        <textarea aria-describedby={service || requirements.length > 0 ? "inquiry-guidance" : undefined} name="message" placeholder="Tell us what you’re looking for." rows={5} required maxLength={2000} />
      </label>
      <div className="form-actions">
        <button className="button button-primary" type="submit" value="email"><Mail size={18} aria-hidden="true" /> Open email draft</button>
        <button className="button button-outline" type="submit" value="whatsapp"><FaWhatsapp size={18} aria-hidden="true" /> Open WhatsApp</button>
      </div>
      <p className="form-hint">Review and send the message in your email app or in WhatsApp.</p>
    </form>
  );
}
