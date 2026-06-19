import { defineConfig } from "tsdown";

export default defineConfig([
  {
    entry: ["src/id.ts"],
    dts: true,
    format: ["esm"],
    hash: false,
    fixedExtension: true,
  },
]);
