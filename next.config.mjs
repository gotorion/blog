import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default (phase) => ({
  experimental: { globalNotFound: true },
  output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
  distDir: "dist",
  trailingSlash: true,
  devIndicators: false,
});
