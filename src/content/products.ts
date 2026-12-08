export const productCategories = [
  "Cables & termination",
  "Distribution & enclosures",
  "Active equipment",
  "Tools & testing",
  "Installation accessories",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  id: string;
  title: string;
  description: string;
  category: ProductCategory;
  imageUrl: string;
  keywords: string[];
  specify: string[];
};

const cable = "Cables & termination";
const distribution = "Distribution & enclosures";
const active = "Active equipment";
const tools = "Tools & testing";
const accessories = "Installation accessories";

function product(
  id: string,
  title: string,
  category: ProductCategory,
  description: string,
  keywords: string[],
  specify: string[],
): Product {
  return { id, title, category, description, imageUrl: `/catalog/${id}.webp`, keywords, specify };
}

const products: Product[] = [
  product("fiber-optic-cable", "Fiber Optic Cable", cable,
    "Feeder and distribution cable for aerial, duct and other outside-plant routes.",
    ["adss", "armored", "backbone", "gyts", "gyxtw", "single mode"],
    ["Route and installation method", "Fiber count and fiber type", "Reel length and quantity"]),
  product("drop-wire", "FTTH Drop Cable", cable,
    "Flat or round cable for the last span from the distribution point to the subscriber.",
    ["drop wire", "drop fiber", "figure 8", "g657", "pre-terminated"],
    ["Indoor, outdoor or aerial route", "Fiber count and length", "Bare or pre-terminated ends"]),
  product("patch-cable", "Fiber Patch Cord", cable,
    "Factory-terminated fiber jumpers for ONTs, patch panels and active equipment.",
    ["patch cable", "jumper", "sc apc", "sc upc", "lc", "simplex", "duplex"],
    ["Connector and polish on both ends", "Fiber type and length", "Simplex or duplex"]),
  product("fiber-pigtails", "Fiber Pigtails", cable,
    "Single-ended fiber leads for fusion splicing into panels, boxes and trays.",
    ["sc", "lc", "splice", "color coded pigtail"],
    ["Connector and polish type", "Fiber type and buffer size", "Length, colors and quantity"]),
  product("plc-splitters", "PLC Optical Splitters", distribution,
    "Divide a passive optical signal among subscriber branches in an FTTH network.",
    ["1x4", "1x8", "1x16", "1x32", "splitter ratio", "pon", "coupler"],
    ["Split ratio and package style", "Connector and polish type", "Input and output lead lengths"]),
  product("fiber-adapters", "Fiber Adapters & Fast Connectors", cable,
    "Mating adapters and field-installable connectors for termination and patching.",
    ["coupler", "adapter", "fast connector", "sc apc", "sc upc", "lc", "uniboot"],
    ["Adapter or field connector type", "SC, LC or other format", "APC or UPC polish"]),
  product("distribution-boxes", "Fiber Distribution & Termination Boxes", distribution,
    "Enclosures for terminating, splitting and organizing fibers at access points.",
    ["fdb", "fat", "atb", "nap", "terminal box", "subscriber outlet", "wall box"],
    ["Required port and splice capacity", "Indoor or outdoor mounting", "Splitter and adapter provisions"]),
  product("splice-closures", "Fiber Splice Closures", distribution,
    "Dome and inline enclosures for protecting and organizing splices along the route.",
    ["joint closure", "dome", "inline", "splice tray", "fiber joint"],
    ["Dome or inline arrangement", "Splice capacity and cable entry sizes", "Mounting and sealing requirements"]),
  product("optical-patch-panels", "Optical Patch Panels & ODFs", distribution,
    "Rack and wall-mounted fiber management for cross-connects and headends.",
    ["odf", "optical distribution frame", "patch panel", "rack", "liu"],
    ["Port count and connector format", "Rack size or wall-mount arrangement", "Loaded or unloaded panel"]),
  product("optical-line-terminals", "Optical Line Terminals", active,
    "Headend OLT equipment for connecting subscriber devices over a passive optical network.",
    ["olt", "gpon", "epon", "xgs pon", "pon headend"],
    ["PON standard and required ports", "Uplink interfaces and rack space", "Management and provisioning needs"]),
  product("subscriber-terminals", "ONTs & ONUs", active,
    "Subscriber-side equipment for terminating the fiber connection and handing off service.",
    ["ont", "onu", "gpon", "epon", "xgs pon", "optical network terminal", "wifi gateway"],
    ["Existing OLT model and PON standard", "LAN, Wi-Fi or voice features", "Provisioning compatibility"]),
  product("router", "Wi-Fi Routers", active,
    "Equipment for sharing connectivity across homes, offices and customer sites.",
    ["router", "wifi", "wireless", "mesh", "access point", "wan"],
    ["WAN connection and LAN port needs", "Wi-Fi coverage and user count", "Management or mesh requirements"]),
  product("switch", "Network Switches", active,
    "Managed and unmanaged Ethernet switches for distribution and access.",
    ["switch", "poe", "ethernet", "sfp uplink", "managed switch", "unmanaged switch"],
    ["Copper and fiber port counts", "Managed or unmanaged features", "PoE budget and uplink speed"]),
  product("optical-transceivers", "SFP Optical Transceivers", active,
    "Pluggable optical modules for compatible uplink ports and network equipment.",
    ["sfp", "sfp+", "bidi", "optics", "transceiver", "media converter"],
    ["Host device and interface speed", "Wavelength, reach and fiber type", "Connector and paired module requirements"]),
  product("optical-test-tools", "Optical Meters & Test Tools", tools,
    "Tools for checking continuity, optical power or faults on fiber links.",
    ["opm", "vfl", "otdr", "light source", "power meter", "visual fault locator", "pon meter"],
    ["Measurement or testing task", "Wavelength range and adapters", "Network type and link length"]),
  product("splicing-tools", "Fusion Splicers & Fiber Cleavers", tools,
    "Field tools for preparing and joining optical fibers during an installation.",
    ["fusion splicer", "cleaver", "stripper", "splice sleeve", "tool kit"],
    ["Fiber type and expected splice volume", "Required holders and accessories", "Standalone tool or field kit"]),
  product("drop-installation-hardware", "Drop Clamps & Mounting Hardware", accessories,
    "Clamps, hooks and mounting accessories for supporting the subscriber drop route.",
    ["anchor clamp", "suspension clamp", "pole bracket", "banding", "wall hook", "ftth fitting"],
    ["Drop cable profile and size", "Wall, pole or span mounting", "Materials and quantities"]),
  product("fiber-cleaning-kits", "Fiber Inspection & Cleaning Kits", tools,
    "Cleaning pens, cassettes and inspection accessories for connector end faces.",
    ["one click cleaner", "inspection probe", "cleaning pen", "lint free", "cleaning cassette"],
    ["Connector format and access", "Cassette, pen or inspection tool", "Consumable quantities"]),
];

export const featuredProducts = ["fiber-optic-cable", "plc-splitters", "subscriber-terminals"];

export function getProductCatalog(): readonly Product[] {
  return products;
}
