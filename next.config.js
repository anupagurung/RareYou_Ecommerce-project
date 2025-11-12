/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com"],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://e-commerce-platform-66rasoye5-rareyou.vercel.app/api/:path*", // Backend API
      },
    ];
  },
};

module.exports = nextConfig;
