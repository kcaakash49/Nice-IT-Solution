# Nice IT Solution

A static React and Vite website for Nice IT Solution. On first visit, visitors choose IT Services or FTTH Products & Services. The homepages offer a switch and the site keeps the current choice in session storage. The shared `/services` route shows the matching service information.

## Local development

Use Node.js 20.19 or later in the Node.js 20 release line.

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Publish `dist/` to a static host at the site root. The build includes directory index files for public routes and a `404.html` for hosts that serve custom error pages.

The inquiry form prepares an email or WhatsApp draft for the visitor to send. Contact details are defined in `src/content/site.ts` and service content in `src/content/services.ts`.

The FTTH catalog, homepage preview and inquiry form receive product data from route loaders. The loaders share `getProductCatalog` in `src/content/products.ts`, which currently returns static product families. When the inventory API is available, adapt that data source and keep the existing product IDs for links that are already in circulation. The catalog images illustrate the product families and do not show verified inventory.
