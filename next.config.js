/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // "next start" doesn't work with standalone output, so this only turns
  // on inside the Docker build (see Dockerfile), where the runner stage
  // runs .next/standalone/server.js directly instead of "next start".
  // Locally, in Playwright's webServer, and on Vercel, this stays off and
  // everything runs in normal mode.
  ...(process.env.DOCKER_STANDALONE === "1" ? { output: "standalone" } : {}),
};

module.exports = nextConfig;