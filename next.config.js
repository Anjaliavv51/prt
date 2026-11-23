const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.join(__dirname, "./"),
  outputFileTracingIncludes: {
    "/api/admin/documents/:path*": ["./vault/documents/**/*"],
  },
};

module.exports = nextConfig;
