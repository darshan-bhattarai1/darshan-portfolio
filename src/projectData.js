const projectTechStack = [
  "React",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
];

export const projects = [
  {
    slug: "shopbill",
    name: "ShopBill",
    category: "Restaurant management SaaS",
    status: "IN DEVELOPMENT",
    type: "application",
    logo: "/project-shopbill-mark.svg",
    logoAlt: "ShopBill receipt logo",
    previewImage: "/project-shopbill-preview.webp",
    previewAlt:
      "ShopBill restaurant operations dashboard showing key figures and shortcuts",
    previewWidth: 1440,
    previewHeight: 1100,
    description:
      "A restaurant operations platform in development with React, Tailwind CSS, Node.js, Express.js, MongoDB, and Mongoose, covering POS, billing, inventory, orders, customers, and staff workflows.",
    metaDescription:
      "ShopBill is a restaurant operations platform in development for POS, billing, inventory, orders, customers, and staff workflows.",
    problem:
      "A restaurant's front desk has to coordinate orders, billing, stock, customer records, and staff tasks without losing track of what is happening. ShopBill is my attempt to bring those connected jobs into one operational flow, so an order, its bill, and its inventory impact can live in the same system.",
    solution:
      "ShopBill is being developed as one connected operations platform for point of sale, billing, inventory, orders, customers, and staff. Its goal is to keep the everyday restaurant workflow together instead of splitting it across separate tools.",
    role:
      "ShopBill is my solo build. I planned the workflows, designed the interface, and am implementing the full stack: the React and Tailwind CSS client, Node.js and Express.js backend, and MongoDB and Mongoose data layer. I handle the implementation and release process myself; development of the POS, billing, inventory, orders, customer, and staff workflows is ongoing.",
    visualModules: ["Point of sale", "Orders", "Inventory"],
    focus: projectTechStack,
    accent: "#f4a261",
  },
  {
    slug: "nk-gupta",
    name: "NK Gupta",
    category: "E-commerce application",
    status: "IN DEVELOPMENT",
    type: "application",
    previewImage: "/project-nk-gupta-preview.webp",
    previewAlt:
      "NK Gupta Stores' Action Flame cookware set shown in the enlarged product view",
    previewWidth: 1440,
    previewHeight: 956,
    description:
      "A kitchen-utensil storefront in development with React, Tailwind CSS, Node.js, Express.js, MongoDB, and Mongoose. The complete UI is done.",
    problem:
      "Customers looking for kitchen utensils need a clear way to browse products and understand what is available. NK Gupta is being built as a dedicated online storefront for that shopping experience.",
    solution:
      "I completed the storefront interface and am developing the rest of the application around product discovery and online shopping. The project is still in development.",
    role:
      "I am building NK Gupta independently, from the storefront interface through the full-stack implementation and publishing. The complete UI is done, and development is continuing.",
    focus: projectTechStack,
    accent: "#ef9d59",
  },
  {
    slug: "zylex-shop",
    name: "Zylex Shop",
    category: "E-commerce application",
    status: "LIVE",
    type: "application",
    description:
      "A live shopping experience built with React, Tailwind CSS, Node.js, Express.js, MongoDB, and Mongoose, with product discovery and online purchase workflows.",
    metaDescription:
      "Zylex Shop is a live shopping experience built with React, Tailwind CSS, Node.js, Express.js, MongoDB, and Mongoose.",
    problem:
      "An online shop needs to make it straightforward for customers to discover products and move from browsing to a purchase without confusion.",
    solution:
      "Zylex Shop brings product discovery and online purchase workflows together in a responsive full-stack shopping experience.",
    logo: "/project-zylex-logo.webp",
    logoAlt: "Zylex Shop logo",
    role:
      "I built Zylex Shop independently across the frontend and backend, then published it myself. I handled the implementation and release of its responsive storefront and shopping workflows.",
    focus: projectTechStack,
    url: "https://zylex-shop.vercel.app/",
    linkLabel: "Visit Zylex Shop",
    previewImage: "/project-zylex-preview.webp",
    previewAlt:
      "Zylex Shop storefront with featured products and online shopping navigation",
    previewWidth: 1440,
    previewHeight: 1100,
    accent: "#a48bff",
  },
  {
    slug: "nawajiwan-vet-pet-clinic",
    name: "Nawajiwan Vet & Pet Clinic",
    category: "Business website",
    status: "LIVE",
    type: "website",
    description:
      "A responsive clinic website built with React, Tailwind CSS, Node.js, Express.js, MongoDB, and Mongoose, featuring clinic information, services, WhatsApp contact, and Google reviews.",
    metaDescription:
      "Nawajiwan Vet & Pet Clinic is a responsive website for clinic information, services, WhatsApp contact, and Google reviews.",
    previewImage: "/nawajiwan-project-preview.webp",
    previewAlt:
      "Nawajiwan Vet & Pet Clinic's current website with its Pokhara pet-care hero",
    previewWidth: 1440,
    previewHeight: 1100,
    problem:
      "Pet owners need a clear way to learn about the clinic, understand its services, and find a direct way to get in touch. I shaped the site around that visit: essential clinic information, WhatsApp contact, and reviews are easy to find on a responsive page.",
    solution:
      "The live site brings the clinic's information and services together with direct WhatsApp contact and Google reviews, giving pet owners a simple path from learning about the clinic to contacting it.",
    role:
      "I handled the client relationship and delivery myself. I wrote and sent the cover letter, made the connection with the clinic, managed the project process, then built and published the website. I implemented the responsive interface and the clinic information, services, WhatsApp contact, and Google reviews from first outreach through launch.",
    focus: projectTechStack,
    url: "https://nawajiwanvet.com.np/",
    linkLabel: "Visit Nawajiwan Vet & Pet Clinic website",
    accent: "#72c9ac",
  },
  {
    slug: "nawajiwan-vet-first-version",
    name: "Nawajiwan Vet & Pet Clinic — First Website",
    category: "Veterinary clinic website · first version",
    status: "LIVE",
    type: "website",
    description:
      "The first website I created for Nawajiwan Vet & Pet Clinic, using React and plain CSS to present clinic information, services and teams, and direct appointment and contact paths.",
    metaDescription:
      "The first Nawajiwan Vet & Pet Clinic website used React and CSS to present clinic information, services, teams, and appointment and contact paths.",
    problem:
      "The clinic needed a first online home where pet owners could learn about its veterinary services and reach the team to arrange a visit.",
    solution:
      "This first version introduced the clinic online with service and team information, plus clear routes to contact the clinic or book a visit. It is an earlier version, separate from the current Nawajiwan Vet & Pet Clinic website.",
    role:
      "I built and published this first website independently using React and plain CSS, shaping the clinic information, services, team details, and contact paths into its first online experience before developing the current site.",
    previewImage: "/nawajiwan-first-project-preview.webp",
    previewAlt:
      "First Nawajiwan Vet website with clinic navigation and appointment booking",
    previewWidth: 1440,
    previewHeight: 1100,
    focus: ["React", "CSS"],
    url: "https://nawajiwan-vet.vercel.app/",
    linkLabel: "Visit first Nawajiwan Vet website",
    accent: "#36b875",
  },
  {
    slug: "qr-details-system",
    name: "QR Details System",
    category: "QR information system",
    status: "SOURCE AVAILABLE",
    type: "application",
    description:
      "A separate QR-linked details project for quick access to the clinic's essential information and contact options.",
    problem:
      "People who scan a clinic QR code need to reach useful clinic details and contact options quickly, especially from a phone.",
    solution:
      "The QR Details System connects a scan to a concise, mobile-first details page with the clinic information and contact options in one place.",
    role:
      "I developed the QR Details System independently and prepared its source for publishing. I focused on making the QR entry point, key details, and contact options easy to use on mobile.",
    focus: ["QR details", "Mobile-first", "Contact links"],
    stackHeading: "Project focus",
    stack: ["QR-linked information", "Mobile-first layout", "Contact options"],
    sourceUrl: "https://github.com/darshan-bhattarai1/qr-details-system",
    accent: "#72c9ac",
  },
  {
    slug: "web-smoke",
    name: "Web Smoke",
    category: "Business website",
    status: "LIVE",
    type: "website",
    description:
      "A business website built with React and Tailwind CSS, organized around clear service information and practical user interfaces.",
    problem:
      "A business website should make its services easy to understand and help prospective customers find the next step without digging through unclear pages.",
    solution:
      "Web Smoke organizes business and service information into a focused website with a responsive interface and clear paths for visitors.",
    logo: "/project-websmoke-mark.svg",
    logoAlt: "Web Smoke logo",
    role:
      "I designed, built, and published Web Smoke independently. I handled its React and Tailwind CSS implementation and prepared the live website myself.",
    focus: ["React", "Tailwind CSS"],
    url: "https://websmoke.vercel.app/",
    linkLabel: "Visit Web Smoke website",
    previewImage: "/project-websmoke-preview.webp",
    previewAlt:
      "Web Smoke digital studio website showing its homepage and service messaging",
    previewWidth: 1440,
    previewHeight: 1100,
    accent: "#65c8e8",
  },
  {
    slug: "pokhara-adventure",
    name: "Pokhara Adventure",
    category: "Tourism website",
    status: "PAUSED",
    type: "website",
    description:
      "A tourism and adventure website built with plain HTML and CSS. The project is currently paused.",
    problem:
      "Travelers planning an adventure need a clear introduction to the destination and an easy way to explore available experiences.",
    solution:
      "Pokhara Adventure presents tourism and adventure information in a dedicated website. The project has been published, but further development is currently paused.",
    logo: "/project-pokhara-adventure.svg",
    logoAlt: "Pokhara Adventure logo",
    role:
      "I developed and published Pokhara Adventure independently using plain HTML and CSS. I have paused further work on the project for now.",
    focus: ["HTML", "CSS"],
    url: "https://pokhara-adventure.vercel.app/",
    linkLabel: "Visit Pokhara Adventure website",
    previewImage: "/project-pokhara-adventure-preview.webp",
    previewAlt:
      "Pokhara Adventure website featuring Pokhara tourism and mountain destinations",
    previewWidth: 1440,
    previewHeight: 1100,
    accent: "#ec8ea6",
  },
];
