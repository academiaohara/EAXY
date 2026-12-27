// `next build` con más memoria: la comprobación de tipos no cabe en los 4 GB por defecto de Node.
// Va en NODE_OPTIONS porque Next la hace en un proceso aparte.
import { spawnSync } from "node:child_process";

process.env.NODE_OPTIONS = ["--max-old-space-size=6144", process.env.NODE_OPTIONS].filter(Boolean).join(" ");
const { status } = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build", ...process.argv.slice(2)], {
  stdio: "inherit",
});
process.exit(status ?? 1);
