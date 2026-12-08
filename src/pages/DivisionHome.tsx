import { Building2, Cable, Headset, MapPin, MonitorUp, Network, ShieldCheck } from "lucide-react";
import { Link, useLoaderData } from "react-router-dom";
import { FiberPlanning, FiberQuoteGuide, ProjectProcess, ServiceFAQ } from "../components/DivisionContent";
import { featuredProducts, type Product } from "../content/products";
import { fiberQuestions, itQuestions, itServices } from "../content/services";
import { contactPath, divisions, fiberCatalogPath, fiberProcurement, fiberService, type Division } from "../content/site";
import { paths } from "../router/paths";

const itScenarios = [
  { icon: MonitorUp, title: "Get your business online", description: "Launch a business website, update an existing one, or add a form that routes inquiries to your team.", service: "web-development" },
  { icon: Building2, title: "Set up or upgrade a workplace", description: "Plan Wi-Fi coverage, wired access and network equipment for a new office or a growing team.", service: "networking-it-support" },
  { icon: ShieldCheck, title: "Improve visibility at your site", description: "Work out which entrances, public areas or stock rooms need cameras, then plan recording and access.", service: "ip-camera-installation" },
];

export default function DivisionHome({ division }: { division: Division }) {
  const isIT = division === "it";
  const info = divisions[division];
  const other = isIT ? divisions.ftth : divisions.it;
  const Icon = info.icon;

  return (
    <div className={`division division-${division}`}>
      <section className="shell division-hero" data-reveal-group aria-labelledby="division-heading">
        <div className="division-hero-copy" data-reveal="left">
          <div className="hero-eyebrow"><Icon size={17} aria-hidden="true" />{info.label}</div>
          <h1 id="division-heading">{isIT ? <>Build better.<br /><span>Run smarter.</span></> : <>Build your next<br /><span>fiber network.</span></>}</h1>
          <p>{isIT
            ? "Websites, applications, camera systems and business networks built around the way you work."
            : "Fiber optic cables, passive components, networking equipment and deployment support for ISPs and installers."}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to={isIT ? paths.services : fiberCatalogPath()}>{isIT ? "Explore IT services" : "Browse the catalog"}</Link>
            <Link className="button button-outline" to={contactPath(isIT ? info.label : fiberProcurement)}>{isIT ? "Discuss a project" : "Request a quote"}</Link>
          </div>
          <div className="hero-location"><MapPin size={17} aria-hidden="true" /> {isIT ? "Based in Tilottama, Rupandehi" : "Equipment inquiries across Nepal"}</div>
        </div>

        <div className="division-visual" data-reveal="right">
          <img src={info.image} alt="" width={1280} height={960} fetchPriority="high" />
          <Link className="hero-switch" to={other.path}>{isIT ? "Switch to FTTH" : "Switch to IT Services"}</Link>
          <div className="visual-caption">
            {isIT ? <Headset size={21} aria-hidden="true" /> : <Cable size={21} aria-hidden="true" />}
            <span>{isIT ? "Development, infrastructure & support" : "From the headend to the subscriber"}</span>
          </div>
        </div>
      </section>

      {isIT ? <ITHomeContent /> : <FiberHomeContent />}
    </div>
  );
}

function ITHomeContent() {
  return (
    <>
      <section className="shell content-section" id="services">
        <div className="section-heading section-heading-split" data-reveal="left">
          <div><h2>Technology that supports<br className="desktop-break" /> the way you work.</h2>
          <p>Choose a service to see what it covers, who it’s for and what to bring to the first conversation.</p></div>
          <Link className="button button-outline" to={paths.services}>See all IT services</Link>
        </div>
        <div className="service-grid" data-reveal-group>
          {itServices.map(({ id, title, description, icon: Icon }) => (
            <Link className="service-card service-link-card" data-reveal="up" key={id} to={`${paths.services}#${id}`}>
              <span className="service-icon"><Icon size={23} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="text-link">Explore service</span>
            </Link>
          ))}
        </div>
      </section>

      <ProjectProcess />

      <section className="shell content-section scenario-section">
        <div className="section-heading" data-reveal="left">
          <h2>Start with what you need to get done.</h2>
          <p>Find a starting point for a new launch, a workplace upgrade or a problem you need fixed.</p>
        </div>
        <div className="scenario-grid" data-reveal-group>
          {itScenarios.map(({ icon: Icon, title, description, service }) => (
            <article key={title} data-reveal="up">
              <Icon size={26} aria-hidden="true" />
              <h3>{title}</h3><p>{description}</p>
              <Link className="text-link" to={`${paths.services}#${service}`}>See what’s involved</Link>
            </article>
          ))}
        </div>
      </section>

      <ServiceFAQ title="IT project questions" questions={itQuestions.slice(0, 3)} />
    </>
  );
}

function FiberHomeContent() {
  const products = useLoaderData<readonly Product[]>();
  const featured = products.filter(({ id }) => featuredProducts.includes(id));
  return (
    <>
      <section className="shell content-section" id="products">
        <div className="section-heading section-heading-split" data-reveal="left">
          <div><h2>What goes into a fiber network.</h2>
          <p>Start with these equipment families or open the full catalog to browse by category.</p></div>
          <Link className="button button-outline" to={fiberCatalogPath()}>Open full catalog</Link>
        </div>
        <div className="product-grid featured-products" data-reveal-group>
          {featured.map(({ id, imageUrl, category, title, description }) => (
            <Link className="product-card featured-product" data-reveal="up" key={id} to={fiberCatalogPath({ product: id })}>
              <div className="product-image"><img src={imageUrl} alt="" loading="lazy" width={480} height={480} /></div>
              <div className="product-copy">
                <p className="product-category">{category}</p><h3>{title}</h3><p>{description}</p>
                <span className="text-link">View product family</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FiberPlanning />
      <FiberQuoteGuide />

      <section className="shell fiber-deploy" data-reveal="left">
        <span className="service-icon"><Network size={25} aria-hidden="true" /></span>
        <div>
          <h2>Expanding an existing fiber network?</h2>
          <p>Share the equipment you already use and the areas you need to connect. We can discuss what to keep, the parts that need to match and what the new build needs.</p>
        </div>
        <Link className="button button-outline" to={contactPath(fiberService)}>Discuss a rollout</Link>
      </section>

      <ServiceFAQ title="FTTH ordering questions" questions={fiberQuestions} />
    </>
  );
}
