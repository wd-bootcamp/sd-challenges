import { toNodeHandler } from "better-auth/node";
import express from "express";

import { auth } from "./auth";
import { errorHandler, notFound } from "./middleware/errors";
import { requireAuth } from "./middleware/auth";
import { cardsRouter } from "./routes/cards";

export const app = express();

// No CORS: the page calls /api on its own address (port 5173) and Vite forwards it to this server.
// For the browser, page and API are one address, so the session cookie travels by itself.

// Better Auth answers everything under /api/auth: login, callback, session, logout.
// It reads the body itself, so it must come before express.json().
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

// The logged-in user, read from the session.
app.get("/api/me", requireAuth, (_request, response) => {
  const { id, name } = response.locals.user;
  response.json({ id, name });
});

app.use("/api/cards", cardsRouter);

// Always last: the 404 handler, then the error handler.
app.use(notFound);
app.use(errorHandler);
