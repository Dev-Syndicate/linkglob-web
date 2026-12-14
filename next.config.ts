import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Old static-site URLs → new routes. permanent = 308, which search engines treat like 301.
  async redirects() {
    return [
      ["/index.html", "/"],
      ["/aboutus.html", "/about"],
      ["/SerWholesale.html", "/services/wholesale"],
      ["/SerReseller.html", "/services/reseller"],
      ["/SolCorporateBusinessVoip.html", "/solutions/business-voip"],
      ["/SolCallcenter.html", "/solutions/business-voip"],
      ["/solutions/call-center", "/solutions/business-voip"],
      ["/SolIPBX.html", "/solutions/ip-pbx"],
      ["/Contactus.html", "/contact"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
