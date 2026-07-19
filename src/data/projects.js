export const projects = [
  {
    slug: "smart-job-portal",
    meta: "01 — MERN / JWT",
    title: "Smart Job Portal",
    problem: "Connecting job seekers with recruiters in a fragmented market requires secure, role-based access and reliable data handling.",
    solution: "Engineered a MERN-based portal with JWT authentication, role-based dashboards, and an optimized resume submission pipeline, significantly reducing application friction.",
    content: [
      "The core challenge of this project was managing concurrent access levels. A recruiter needed to see candidate pools, while a candidate needed a sanitized, application-only view of the platform.",
      "I implemented a middleware-driven authentication system using JSON Web Tokens. By attaching a payload containing user roles, the Express backend could strictly gate endpoints, ensuring data integrity without repeating authorization logic across controllers.",
      "For the resume submission pipeline, I utilized Multer for multipart form data handling, storing files directly in a secure cloud bucket rather than the database, keeping the MongoDB documents lean and highly queryable."
    ]
  },
  {
    slug: "online-bookstore",
    meta: "02 — React / Node",
    title: "Online Bookstore",
    problem: "Scaling cart and checkout state without compromising backend security or transactional integrity.",
    solution: "Architected a secure Node.js backend with MongoDB transactional queries, handling cart persistence and admin inventory management with zero data loss.",
    content: [
      "E-commerce applications live or die by their checkout flow. If a user adds an item to their cart, but the backend inventory isn't locked or decremented atomically, you risk overselling products.",
      "I utilized MongoDB ACID transactions for the checkout process. This ensured that decrementing inventory, creating an order record, and clearing the user's cart happened as a single, all-or-nothing operation.",
      "On the frontend, React Context API was used to manage the global cart state, persisting it to local storage for unauthenticated users, and syncing it to the backend database upon login."
    ]
  }
];