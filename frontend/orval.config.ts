import { defineConfig } from "orval";

export default defineConfig({
  electroverse: {
    input: "./openapi.json",
    output: {
      target: "./src/api/client.ts",
      client: "react-query",
      httpClient: "fetch",
    },
  },
});
