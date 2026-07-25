import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const command = process.argv[2];
const allowedCommands = new Set(["build", "dev", "preview"]);

if (!allowedCommands.has(command)) {
  console.error(`Unsupported Astro command: ${command ?? "(missing)"}`);
  process.exit(1);
}

const astroCli = fileURLToPath(new URL("../node_modules/astro/astro.js", import.meta.url));
const child = spawn(process.execPath, [astroCli, command, ...process.argv.slice(3)], {
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: "1",
  },
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error(error);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) {
    console.error(`Astro terminated by signal ${signal}.`);
    process.exit(1);
  }
  process.exit(code ?? 1);
});
