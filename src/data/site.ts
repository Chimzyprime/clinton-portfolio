/**
 * All portfolio content lives here. Components only render what is in this
 * file, so editing your work never means touching layout code.
 *
 * Rules for this file:
 *  - Only facts that are true and can be defended. No invented metrics,
 *    client results, or roles.
 *  - `year` is optional: leave it out when you are not sure.
 *  - `href` is optional: a project only shows a link when one is set.
 *  - `image` is optional: when you add one you MUST give width and height so
 *    the browser can reserve the space and nothing shifts while it loads.
 */

export interface WorkImage {
  src: string; // path under /public, e.g. "/work/talorify.jpg"
  alt: string; // describe what the image shows, for screen readers
  width: number; // intrinsic pixel width of the file
  height: number; // intrinsic pixel height of the file
}

/**
 * Hero portrait: a transparent cutout (WebP with alpha) in /public.
 * width and height MUST be the file's real pixel size: they reserve the space
 * before the image loads, so nothing shifts. The lighting behind it is CSS
 * (see .portrait-light in globals.css), not part of the image.
 */
export const portrait: WorkImage = {
  src: "/portrait.webp",
  alt: "Portrait of Nwachukwu Clinton Chimaroke in a black suit, white shirt and black tie",
  width: 1145,
  height: 1254,
};

export const site = {
  name: "Nwachukwu Clinton Chimaroke",
  shortName: "Clinton Chimaroke",
  location: "Umudike, Abia State, Nigeria",
  email: "chimzyprime@gmail.com",
  intro:
    "Brand designer and full-stack developer. Brand identity, campaign graphics and websites.",
  /** Hero copy, as written in the creative brief. */
  hero: {
    headline: "I build brands and digital experiences.",
    title: "Brand Designer × Full-Stack Developer",
    description:
      "Logos, brand systems and campaign graphics, plus the websites to launch them on.",
  },
  socials: [
    { label: "X", handle: "@chimzyprime", href: "https://x.com/chimzyprime" },
    {
      label: "LinkedIn",
      handle: "nwachukwu-clinton",
      href: "https://www.linkedin.com/in/nwachukwu-clinton/",
    },
    {
      label: "GitHub",
      handle: "Chimzyprime",
      href: "https://github.com/Chimzyprime",
    },
    {
      label: "Pinterest",
      handle: "chimarokenwachukwu",
      href: "https://www.pinterest.com/chimarokenwachukwu",
    },
  ],
} as const;

/** What you offer. UI/UX design is deliberately not listed. */
export const services = [
  {
    n: "01",
    title: "Brand identity design",
    description:
      "Logos and the systems around them: typography, colour and guidelines, so a brand looks like itself everywhere it appears.",
    capabilities: [
      "Logo design",
      "Logo systems",
      "Brand identity development",
      "Typography",
      "Colour systems",
      "Brand guidelines",
      "Visual identity applications",
    ],
  },
  {
    n: "02",
    title: "Campaign & community graphics",
    description:
      "Graphics that announce and promote: campaign visuals, event materials and social media assets for brands, projects and online communities.",
    capabilities: [
      "Campaign graphics",
      "Community graphics",
      "Promotional flyers",
      "Banners",
      "Event graphics",
      "Social media assets",
      "Launch creatives",
    ],
  },
  {
    n: "03",
    title: "Full-stack development",
    description:
      "Responsive, accessible websites and web applications. I work on both the frontend and the backend, and can build from an existing design.",
    capabilities: [
      "Website development",
      "Web application development",
      "Frontend development",
      "Backend development",
      "Landing page implementation from existing designs",
    ],
  },
] as const;

/** Tools grouped by discipline. Keep this list to things you actually use. */
/**
 * Tools & technologies. `icon` is a key of brandIcons (an official mark) or a
 * neutral Lucide icon name for tools that have no mark in that set.
 */
export interface Tool {
  name: string;
  kind: string;
  icon: string;
}

export const tools: { group: string; blurb: string; items: readonly Tool[] }[] = [
  {
    group: "Brand & graphic design",
    blurb: "What I use for identities, campaign graphics and print.",
    items: [
      { name: "Adobe Illustrator", kind: "Vector graphics", icon: "PenTool" },
      { name: "Adobe Photoshop", kind: "Image editing", icon: "ImageIcon" },
      { name: "Canva Pro", kind: "Design platform", icon: "LayoutTemplate" },
    ],
  },
  {
    group: "Full-stack development",
    blurb: "What I build websites with.",
    items: [
      { name: "HTML", kind: "Language", icon: "html" },
      { name: "CSS", kind: "Language", icon: "css" },
      { name: "JavaScript", kind: "Language", icon: "javascript" },
      { name: "TypeScript", kind: "Language", icon: "typescript" },
      { name: "React", kind: "UI library", icon: "react" },
      { name: "Next.js", kind: "React framework", icon: "nextjs" },
      { name: "Tailwind CSS", kind: "CSS framework", icon: "tailwind" },
      { name: "Framer", kind: "No-code website platform", icon: "framer" },
      { name: "Framer Motion", kind: "React animation library", icon: "Waypoints" },
      { name: "GitHub", kind: "Code hosting & version control", icon: "github" },
    ],
  },
];

export const about = {
  heading: "Designer and developer.",
  intro:
    "I'm Nwachukwu Clinton Chimaroke, a brand designer and full-stack developer. I design logos and brand systems, and I code the websites and apps that go with them.",
  paragraph:
    "I start by working out what the project has to do and who it is for. Then I settle on a direction, design it and build it.",
  title: "Brand Designer × Full-Stack Developer",
  location: "Based in Nigeria · Working Worldwide",
  principles: [
    {
      n: "01",
      title: "Understand",
      body: "Every project starts with the problem: who it is for and what it has to do.",
    },
    {
      n: "02",
      title: "Think",
      body: "I settle on one clear direction before anything is drawn or coded.",
    },
    {
      n: "03",
      title: "Design",
      body: "I build the visual system: type, colour, layout and the rules that keep it consistent.",
    },
    {
      n: "04",
      title: "Build",
      body: "I turn the design into a working, responsive site.",
    },
  ],
} as const;

/**
 * Web builds carousel (components/WebBuilds.tsx).
 *
 * The six entries below are PLACEHOLDERS: generic mockups, not real projects.
 * To swap one for a real site, replace the entry with:
 *   {
 *     title: "Project name",
 *     tagline: "Brand site, Next.js",
 *     href: "https://the-live-site.com",
 *     image: { src: "/builds/project.webp", alt: "…", width: 1600, height: 1000 },
 *   }
 * Put the hero screenshot (16:10 works best) in /public/builds/. When `image`
 * is set the card shows the screenshot inside the browser frame; when `href`
 * is set the caption shows a "Visit site" link. `placeholder` and the colour
 * fields can then be deleted.
 */
export interface WebBuild {
  title: string;
  tagline: string;
  href?: string;
  image?: { src: string; alt: string; width: number; height: number };
  /** Phone-sized screenshot, shown instead of `image` below 768px. */
  mobileImage?: { src: string; width: number; height: number };
  /** Marks a stand-in mockup. Remove when the entry is a real site. */
  placeholder?: boolean;
  /** Placeholder mockup colours only. */
  mock?: { accent: string; bg: string; ink: string; url: string };
}

export const webBuilds: WebBuild[] = [
  { title: "ThemisX", tagline: "Brand & front-end · Zenith Bank Zecathon 6.0", placeholder: false },
  { title: "VALORA", tagline: "Fashion e-commerce · Next.js", href: "https://valora-site-gamma.vercel.app", image: { src: "/work/valora.webp", alt: "VALORA homepage: two moving columns of fashion photography beside the headline Wear your perspective", width: 1440, height: 900 }, mobileImage: { src: "/work/valora-mobile.webp", width: 780, height: 976 } },
  { title: "Creatix Labs", tagline: "Concept Web3 studio site · Next.js", href: "https://creatix-studio-creative-chimzy.vercel.app", image: { src: "/work/creatix.webp", alt: "Creatix Labs homepage with the headline Web3 brands that make sense on first click", width: 1440, height: 900 }, mobileImage: { src: "/work/creatix-mobile.webp", width: 780, height: 976 } },
  { title: "Obsidia", tagline: "Crypto investment concept · Next.js", href: "https://obsidia-site-chi.vercel.app", image: { src: "/work/obsidia.webp", alt: "Obsidia homepage: a dark obsidian crypto investment landing page with a neon accent", width: 1440, height: 900 }, mobileImage: { src: "/work/obsidia-mobile.webp", width: 780, height: 976 } },
  { title: "Your brand studio site", tagline: "Placeholder · Next.js", placeholder: true, mock: { accent: "#e2574c", bg: "#141413", ink: "#f2f0eb", url: "yourstudio.com" } },
  { title: "Your fintech product", tagline: "Placeholder · Next.js", placeholder: true, mock: { accent: "#3b82f6", bg: "#0e1424", ink: "#e8eefc", url: "yourfintech.io" } },
  { title: "Your creative agency", tagline: "Placeholder · Next.js", placeholder: true, mock: { accent: "#c8f169", bg: "#10130d", ink: "#eef5dc", url: "youragency.co" } },
  { title: "Your Web3 community", tagline: "Placeholder · Next.js", placeholder: true, mock: { accent: "#a78bfa", bg: "#15111f", ink: "#efeaff", url: "yourdao.xyz" } },
  { title: "Your fashion label", tagline: "Placeholder · Next.js", placeholder: true, mock: { accent: "#1a1917", bg: "#efe9dd", ink: "#1a1917", url: "yourlabel.com" } },
  { title: "Your event landing page", tagline: "Placeholder · Next.js", placeholder: true, mock: { accent: "#f59e0b", bg: "#1a1410", ink: "#fbf1e0", url: "yourevent.com" } },
];

/* ------------------------------------------------------------------------ *
 * Design work (components/DesignWork.tsx, /work/[slug], /designs)
 * ------------------------------------------------------------------------ */

/** A full identity project. Opens its own case-study page at /work/<slug>. */
export interface BrandSystem {
  slug: string;
  title: string;
  year?: string;
  summary: string;
  /** Label under the title. Defaults to "Brand identity". */
  kind?: string;
  /** True when the case study is a hand-built page at src/app/work/<slug>. */
  custom?: boolean;
  /** Hero image for the card and case study. Placeholder art shows until set. */
  image?: WorkImage;
}

/** Real projects from `work` above; copy is reused, nothing is invented. */
export const brandSystems: BrandSystem[] = [
  { slug: "kaidivox", title: "KAIDIVOX Technologies", year: "2026", summary: "Logo system and brand pack for a technology company, from monogram exploration to a full identity kit." },
  { slug: "talorify", title: "Talorify", year: "2026", summary: "Logo and two-colour identity for a Chrome extension that helps job seekers get past ATS filters." },
  { slug: "abia-fashion-week", title: "Abia Fashion Week 2026", year: "2026", kind: "Event design", custom: true, summary: "The flyer, designer announcement and countdown series for the Street Edition, plus footage from the day.", image: { src: "/work/abia/flyer.webp", alt: "Abia Fashion Week 2026 Street Edition flyer: two models in jackets, gold title, ticket 2K, 4th December 2026", width: 1080, height: 1350 } },
];

export const designCategories = ["Social Media", "Web3", "Pitch Decks", "Thumbnails", "Events", "Abia Web3 Network"] as const;
export type DesignCategory = (typeof designCategories)[number];

/**
 * Single pieces (flyers, banners, posts, deck visuals). They feed the moving
 * strip on the home page and the filterable gallery at /designs.
 * Entries without `image` show placeholder art; add an image to replace it
 * (width/height required so nothing shifts while it loads).
 */
export interface DesignPiece {
  title: string;
  category: DesignCategory;
  image?: WorkImage;
}

export const designs: DesignPiece[] = [
  { title: "ESPEES exchange flyer", category: "Web3", image: { src: "/work/flyers/espees-plug.webp", alt: "ESPEES flyer: 'Your ESPEES. Your plug.' A man holding a glowing gold ESPEES coin, with buy and sell tags and a WhatsApp contact", width: 1080, height: 1350 } },
  { title: "FOMO Life global airdrop", category: "Web3", image: { src: "/work/designs/fomo-airdrop.webp", alt: "FOMO Life Global Airdrop poster: black and gold, three steps to qualify, an open gift box with parachuting coins and 1,000 eligible wallets", width: 736, height: 920 } },
  { title: "Crypto thread covers: Ethereum and Deadbox", category: "Web3", image: { src: "/work/designs/thread-covers.webp", alt: "Two crypto thread covers: an Ethereum cover with a lone figure before a dark Ethereum symbol, and a Deadbox cover with a gold skull coin and the line Stability is not enough", width: 736, height: 1104 } },
  { title: "Web3 brand banners: APEX and FOMO", category: "Web3", image: { src: "/work/designs/brand-banners.webp", alt: "Three brand banners: APEX Foundation in gold, and two FOMO Life banners in black and yellow", width: 736, height: 1104 } },
  { title: "UniPod matriculation photo shoot flyer", category: "Events", image: { src: "/work/flyers/unipod-matriculation.webp", alt: "UniPod Matriculation Photo Shoot 2026 flyer: photo studio with softboxes, camera, graduation cap and scroll, green and gold", width: 1080, height: 1350 } },
  { title: "Smoked catfish promo flyer", category: "Social Media", image: { src: "/work/flyers/smoked-catfish.webp", alt: "Smoked catfish promo flyer: bowls of smoked catfish, full and small pack prices, order now badge and WhatsApp contact", width: 1080, height: 1350 } },
  { title: "BSA Women Beyond Boundaries webinar flyer", category: "Events", image: { src: "/work/designs/bsa-webinar.webp", alt: "Block-Scholars Africa webinar flyer, Women Beyond Boundaries, with eleven speaker portraits on a maroon and orange grid, date and time zones", width: 736, height: 981 } },
  { title: "Hustle campaign: March", category: "Social Media", image: { src: "/work/designs/hustle-march.webp", alt: "Hustle app poster for March 2026: a woman cheering on an orange bean bag with a laptop, blue background, app store badges", width: 736, height: 920 } },
  { title: "Hustle campaign: Safe and verified", category: "Social Media", image: { src: "/work/designs/hustle-verified.webp", alt: "Hustle app poster: a smiling runner holding a parcel with a verified badge, three trust points and app store badges", width: 736, height: 920 } },
  { title: "Hustle campaign: Too much hustle?", category: "Social Media", image: { src: "/work/designs/hustle-too-much.webp", alt: "Hustle app poster: a woman overloaded with parcels and shopping bags above a woman relaxing on a sofa with her phone", width: 736, height: 920 } },
  { title: "Hustle campaign: April Fools", category: "Social Media", image: { src: "/work/designs/hustle-april-fools.webp", alt: "Hustle April Fools poster, before and after: a messy kitchen with grumpy groceries beside a tidy home delivery", width: 736, height: 920 } },
  { title: "Web3 role banners: R.E.N.E and BotJayBlast", category: "Web3", image: { src: "/work/designs/role-banners.webp", alt: "Two Web3 community role banners with character art, one orange for R.E.N.E and one blue for BotJayBlast", width: 736, height: 1104 } },
  { title: "Abia Web3 Network Independence post", category: "Abia Web3 Network", image: { src: "/work/designs/abia-web3-independence.webp", alt: "Abia Web3 Network post for Nigeria 66th Independence Anniversary: a smiling woman in a green and white headwrap above the National Theatre", width: 736, height: 981 } },
  { title: "Abia Fashion Week flyer", category: "Events", image: { src: "/work/abia/flyer.webp", alt: "Abia Fashion Week 2026 Street Edition flyer", width: 1080, height: 1350 } },
  { title: "Community meetup flyer", category: "Events" },
];
