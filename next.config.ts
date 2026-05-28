import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: "standalone",
  allowedDevOrigins: ["10.10.17.190", "10.10.17.190:3000"],
};

export default nextConfig;
