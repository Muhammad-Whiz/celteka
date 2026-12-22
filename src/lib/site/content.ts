/**
 * Celteka — content & imagery.
 * "Ceļteka" (Latvian) means both the road-path and the Plantago major plant
 * that grows along every Latvian path. This brand site weaves both meanings.
 */

export const SITE = {
  name: "Celteka",
  nameLv: "Ceļteka",
  tagline: "Where Latvia connects.",
  taglineLong:
    "Local community in one place — a living market, shared journeys, and the slow art of exploring Latvia.",
  location: "Madona · Eastern Latvia",
  coords: { lat: 56.8557, lng: 26.2049 },
  mapsUrl:
    "https://www.google.com/maps/place/Celteka/@56.8556919,26.2047444,125m/data=!3m1!1e3!4m6!3m5!1s0x46e992150ca81bd7:0xa1e9fac3461a79d2!8m2!3d56.8557387!4d26.204946!16s%2Fg%2F11b6lhngpl",
} as const;

export const IMAGES = {
  // Generated cinematic hero (fallback handled in component)
  hero: "/celteka/hero.jpg",
  // Latvia forest / landscape
  forest1:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/49540cabae9f.jpg",
  forest2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/e0a57c646674.jpg",
  forestPortrait:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/20690e13110f.webp",
  // Plantago major (the "ceļteka" plant)
  plantPortrait:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/7d6cef132bec.jpeg",
  plantWide:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d9a79c5a8b0e.jpg",
  plantSquare:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/4418823e61b7.jpg",
  plantWide2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a1c56e4e99a3.jpg",
  // Market / produce
  marketWide:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a70c803c81b4.jpg",
  marketPortrait:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/8ce281467ee9.jpg",
  marketWide2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/9f545f973e2c.jpg",
  // Roads / countryside
  road1:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a4b0e0afa087.jpg",
  road2:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2708e315d091.jpeg",
  road3:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/4d880732e462.jpg",
} as const;

export const PILLARS = [
  {
    id: "market",
    index: "01",
    title: "The Market",
    titleLv: "Tirgus",
    description:
      "A living marketplace where neighbours trade what they grow, bake and craft — fresh produce, cellar cheese, honey from the Latgale woods, and handmade things that carry a story.",
    accent: "amber",
    icon: "Sprout",
    image: IMAGES.marketWide,
    imageAlt: "Latvian farmers market with fresh local produce",
  },
  {
    id: "transport",
    index: "02",
    title: "Shared Journeys",
    titleLv: "Satiksme",
    description:
      "See every route from your nearest stop — and share a ride on the same road. Private trips alongside public transport, so no village stays unreachable and no seat travels empty.",
    accent: "moss",
    icon: "Bus",
    image: IMAGES.road2,
    imageAlt: "Rural Latvia countryside road through forest",
  },
  {
    id: "explore",
    index: "03",
    title: "Discover Latvia",
    titleLv: "Atklājumi",
    description:
      "Slow travel through Latvia's regions — hidden lakes, manor houses, craft workshops and farmsteads. The kind of places you only find when a local points the way.",
    accent: "forest",
    icon: "Compass",
    image: IMAGES.forest2,
    imageAlt: "Misty Latvian forest landscape",
  },
] as const;

export const STATS = [
  { value: 4300, suffix: "+", label: "Routes & rides shared", sub: "across Latvia's regions" },
  { value: 1200, suffix: "+", label: "Local makers & growers", sub: "in the marketplace" },
  { value: 9, suffix: "", label: "Regions connected", sub: "from Vidzeme to Latgale" },
  { value: 26, suffix: "k", label: "Neighbours onboard", sub: "and growing every week" },
] as const;

export const MARKET_HIGHLIGHTS = [
  {
    title: "Cellar & farm cheese",
    desc: "Aged the Latgale way — from the farmsteads around Rēzekne, where Ceļtekas cheese is tasted and taken home.",
    image: IMAGES.marketPortrait,
  },
  {
    title: "Garden & wild harvest",
    desc: "Vegetables dug that morning, mushrooms from the pine forest, berries picked along the path.",
    image: IMAGES.marketWide2,
  },
  {
    title: "Crafted by hand",
    desc: "Woollen textiles, ceramics, beeswax and honey — objects made slowly, the way they've always been made here.",
    image: IMAGES.forestPortrait,
  },
] as const;

export const EXPLORE_PLACES = [
  {
    name: "Latgale heartland",
    region: "Eastern Latvia",
    note: "Lakes, pottery villages and the singing farms around Rēzekne.",
    image: IMAGES.forest1,
  },
  {
    name: "Forest paths",
    region: "Everywhere",
    note: "Where the ceļteka plant grows — the green companion of every roadside.",
    image: IMAGES.road1,
  },
  {
    name: "Farmstead tables",
    region: "Countryside",
    note: "Taste cheese, bread and mead where they are made.",
    image: IMAGES.road3,
  },
] as const;

export const PLANT_FACTS = [
  {
    title: "Grows along every path",
    desc: "Plantago major — lielā ceļteka — thrives along roadsides and footpaths, which is exactly how it earned its Latvian name: the plant of the road.",
  },
  {
    title: "An old healing friend",
    desc: "Used for centuries across the Baltics to soothe wounds, calm coughs and ease inflammation — a green first-aid kit at your feet.",
  },
  {
    title: "Holds the soil together",
    desc: "Tough, generous and quietly persistent — it binds the ground it stands on, much like a community binds a place.",
  },
] as const;

export const NAV_LINKS = [
  { href: "#story", label: "Story" },
  { href: "#pillars", label: "What we do" },
  { href: "#market", label: "Market" },
  { href: "#explore", label: "Explore" },
  { href: "#plant", label: "The plant" },
  { href: "#location", label: "Visit" },
] as const;
