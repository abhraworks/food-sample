import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // Concept 01 (Editorial) is the full multi-page site at "/".
      {
        source: "/concepts/editorial",
        destination: "/",
        permanent: true,
      },
      // Earlier brand & studio routes → the Alder House structure.
      { source: "/collection", destination: "/menu", permanent: true },
      {
        source: "/collection/:slug",
        destination: "/menu/:slug",
        permanent: true,
      },
      { source: "/maison", destination: "/house", permanent: true },
      { source: "/craft", destination: "/occasions", permanent: true },
      { source: "/work", destination: "/menu", permanent: true },
      {
        source: "/work/:slug",
        destination: "/menu/:slug",
        permanent: true,
      },
      { source: "/studio", destination: "/house", permanent: true },
      { source: "/services", destination: "/occasions", permanent: true },
      // Common booking synonyms.
      { source: "/reservations", destination: "/book", permanent: true },
      { source: "/bookings", destination: "/book", permanent: true },
      { source: "/events", destination: "/occasions", permanent: true },
    ];
  },
};

export default nextConfig;
