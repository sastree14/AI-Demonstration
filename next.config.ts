import type { NextConfig } from "next";

const forGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // Live agent preview requires a Next.js server; main remains static on Pages.
  ...(forGitHubPages ? { output: "export" as const } : {}),
  reactStrictMode: true,
  trailingSlash: true,
  ...(forGitHubPages ? { basePath: "/AI-Demonstration" } : {}),
};

export default nextConfig;
