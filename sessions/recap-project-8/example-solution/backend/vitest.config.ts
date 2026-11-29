import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // app.ts imports auth.ts, which reads these variables when it loads.
    // Dummy values are enough: the tests never talk to MongoDB or GitHub.
    env: {
      MONGODB_URI: "mongodb://127.0.0.1:27017/flashcards-test",
      BETTER_AUTH_URL: "http://localhost:3001",
      BETTER_AUTH_SECRET: "test-secret-test-secret-test-secret-1234",
      FRONTEND_URL: "http://localhost:5173",
      GITHUB_CLIENT_ID: "test-client-id",
      GITHUB_CLIENT_SECRET: "test-client-secret",
    },
  },
});
