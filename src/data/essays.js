export const essays = [
  {
    slug: "architecture-of-scalable-apis",
    date: "OCT 2024",
    title: "The Architecture of Scalable APIs",
    excerpt: "Exploring the nuances of REST versus GraphQL, and how to structure endpoints for high-traffic backend systems.",
    content: [
      "When building systems that need to handle thousands of requests per second, the choice between REST and GraphQL is rarely binary. It’s about matching the architecture to the specific data-fetching patterns of your client.",
      "REST offers incredible caching capabilities due to its predictable HTTP methods. When an endpoint represents a specific resource, we can leverage CDN caching and ETags effectively. However, this often leads to over-fetching or under-fetching when the client needs composite data.",
      "GraphQL solves the fetching precision problem but shifts the complexity to the server. Without careful query depth limiting and batching, a malicious or poorly written client query can easily exhaust your database connections.",
      "In my recent MERN stack implementations, I've found a hybrid approach works best: strict REST for public-facing, cacheable resources, and GraphQL for complex, authenticated dashboard data where client needs are highly volatile."
    ]
  },
  {
    slug: "dockerizing-mern-stack",
    date: "AUG 2024",
    title: "Dockerizing the MERN Stack: A Practical Guide",
    excerpt: "Why containerization matters for local development, and how to structure your Docker Compose files for maximum efficiency.",
    content: [
      "Environment drift is the enemy of productivity. 'It works on my machine' isn't just a meme; it's a symptom of unmanaged dependencies. Docker solves this by packaging your application and its environment into a single, immutable container.",
      "When containerizing a MERN stack, the biggest mistake developers make is copying all source code into the container before installing dependencies. This means every time you change a single line of code, Docker rebuilds the `node_modules` layer, destroying build cache performance.",
      "The solution is to copy only `package.json` and `package-lock.json` first, run `npm install`, and then copy the rest of the source code. Combine this with Vite's hot module replacement (HMR) mounted via volumes, and your local development experience remains instantaneous."
    ]
  },
  {
    slug: "database-indexing-speed-vs-storage",
    date: "JUN 2024",
    title: "Database Indexing: Speed vs. Storage",
    excerpt: "A deep dive into how indexing works under the hood in MongoDB, and the trade-offs you make when optimizing for read speed.",
    content: [
      "Indexes are special data structures that store a small portion of the collection's data in an easy-to-traverse form. Without an index, MongoDB must perform a collection scan, scanning every document in a collection to select those matching the query.",
      "However, indexes come with a cost. Every index you add increases the storage footprint of your database. More importantly, indexes slow down write operations (inserts, updates, and deletes) because the database must update both the data and the index structures.",
      "The golden rule: index for your read patterns, not your data schema. Use the ESR (Equality, Sort, Range) rule when building compound indexes to ensure your queries can utilize them efficiently without hitting memory limits."
    ]
  }
];