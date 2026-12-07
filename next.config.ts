import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old cPanel hosting redirected visitors here; browsers that cached
      // that redirect should land on the home page, not a 404.
      {
        source: "/cpanel_account_suspended.html",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
