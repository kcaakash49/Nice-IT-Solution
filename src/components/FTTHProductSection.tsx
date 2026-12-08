import { Check, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { productCategories, type Product } from "../content/products";
import { contactPath } from "../content/site";

const allProducts = "All products";
const filters = [allProducts, ...productCategories];

function normalizeSearch(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim();
}

export default function ProductCatalog({ products }: { products: readonly Product[] }) {
  const [params] = useSearchParams();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const category = filters.find((filter) => filter === params.get("category")) ?? allProducts;
  const selected = products.find(({ id }) => id === params.get("product"));
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const matches = products.filter((product) => {
    if (category !== allProducts && category !== product.category) return false;
    const text = normalizeSearch([product.title, product.description, product.category, ...product.keywords].join(" "));
    return terms.every((term) => text.includes(term));
  });

  useEffect(() => {
    const modal = dialog.current;
    if (selected && modal && !modal.open) modal.showModal();
    if (!selected && modal?.open) modal.close();
  }, [selected]);

  function setCategory(filter: string) {
    const next = new URLSearchParams(params);
    next.set("catalog", "ftth");
    if (filter === allProducts) next.delete("category");
    else next.set("category", filter);
    void navigate({ pathname, hash, search: next.toString() }, { replace: true, preventScrollReset: true });
  }

  function setProduct(product: Product | undefined) {
    const next = new URLSearchParams(params);
    next.set("catalog", "ftth");
    if (product) next.set("product", product.id);
    else next.delete("product");
    void navigate({ pathname, hash, search: next.toString() }, { replace: !product, preventScrollReset: true });
  }

  return (
    <section className="shell content-section catalog-section" id="products" aria-labelledby="products-title">
      <div className="section-heading" data-reveal="left">
        <h2 id="products-title">FTTH product catalog.</h2>
        <p>Search by product name or a term like GPON, SC/APC or drop cable. Request a quote to confirm models, stock and lead times.</p>
      </div>
      <div className="catalog-toolbar" data-reveal="up">
        <label className="catalog-search">
          <Search size={20} aria-hidden="true" />
          <span className="sr-only">Search products</span>
          <input type="search" placeholder="Search the product catalog" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className="catalog-filters" role="group" aria-label="Filter by product category">
          {filters.map((filter) => (
            <button className="filter-button" type="button" key={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>
              {filter}
            </button>
          ))}
        </div>
      </div>
      <p className="catalog-count" role="status">{matches.length} {matches.length === 1 ? "product family" : "product families"}</p>
      {matches.length ? (
        <div className="product-grid" data-reveal-group>
          {matches.map((product) => (
            <article className="product-card" data-reveal="up" key={product.id}>
              <div className="product-image"><img src={product.imageUrl} alt="" width={480} height={480} loading="lazy" /></div>
              <div className="product-copy">
                <p className="product-category">{product.category}</p>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <button className="button button-outline" type="button" onClick={() => setProduct(product)} aria-label={`View details for ${product.title}`}>
                  View details
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty">
          <h3>No matching products</h3>
          <button className="button button-outline" type="button" onClick={() => { setQuery(""); setCategory(allProducts); }}>
            Clear search and filters
          </button>
        </div>
      )}
      <dialog
        className="product-dialog"
        ref={dialog}
        aria-labelledby="product-dialog-title"
        onCancel={(event) => { event.preventDefault(); setProduct(undefined); }}
        onClick={(event) => { if (event.target === event.currentTarget) setProduct(undefined); }}
      >
        {selected && (
          <div className="dialog-inner">
            <button className="icon-button dialog-close" type="button" onClick={() => setProduct(undefined)} aria-label="Close product details"><X size={21} aria-hidden="true" /></button>
            <img className="dialog-image" src={selected.imageUrl} alt="" width={480} height={480} />
            <div className="dialog-copy">
              <p className="product-category">{selected.category}</p>
              <h2 id="product-dialog-title">{selected.title}</h2>
              <p>{selected.description}</p>
              <h3>Include these details in your inquiry</h3>
              <ul>
                {selected.specify.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}
              </ul>
              <p className="catalog-image-note">Illustrative image. Ask us to confirm the exact model.</p>
              <Link className="button button-primary" to={contactPath(selected.title)}>Request a quote</Link>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
