import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express from "express";

import { auth } from "./auth";
import { errorHandler, notFound } from "./middleware/errors";
import { requireAuth } from "./middleware/auth";
import { cardsRouter } from "./routes/cards";

export const app = express();

// The React app runs on another origin (port 5173), so the browser needs CORS headers.
// credentials: true lets the browser send the session cookie to this API.
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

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
