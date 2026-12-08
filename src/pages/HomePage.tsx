import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { business, divisions } from "../content/site";
import { paths } from "../router/paths";

export default function HomePage() {
  return (
    <div className="shell entry-content">
      <div className="entry-intro" data-reveal="up">
        <p className="eyebrow"><MapPin size={16} aria-hidden="true" /> Tilottama, Rupandehi</p>
        <h1>What can we help you with?</h1>
        <p>Choose IT services for your business or explore fiber equipment and deployment support.</p>
      </div>
      <div className="entry-options" data-reveal-group>
        {Object.entries(divisions).map(([key, { path, label, summary, action, image, icon: Icon }]) => (
          <Link className={`entry-card entry-${key}`} data-reveal={key === "it" ? "left" : "right"} key={path} to={path}>
            <img className="entry-card-image" src={image} alt="" fetchPriority="high" width={1280} height={960} />
            <div className="entry-card-content">
              <span className="entry-card-icon"><Icon size={24} aria-hidden="true" /></span>
              <div className="entry-card-text">
                <h2>{label}</h2>
                <p>{summary}</p>
              </div>
              <span className="entry-card-action">{action}</span>
            </div>
          </Link>
        ))}
      </div>
      <div className="entry-help" data-reveal="up">
        <div><strong>Need both, or unsure where to start?</strong><p>Tell us what you need and we’ll help you find the right starting point.</p></div>
        <Link className="button button-outline" to={paths.contact}>Contact {business.name}</Link>
      </div>
    </div>
  );
}
