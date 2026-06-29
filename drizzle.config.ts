import { defineConfig } from "drizzle-kit";
import { readConfig } from "./src/config.js";

export default defineConfig({
  schema: "src/schema",
  out: "src/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: readConfig().dbUrl,
  },
});