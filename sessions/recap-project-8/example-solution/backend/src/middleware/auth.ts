import { fromNodeHeaders } from "better-auth/node";
import type { RequestHandler } from "express";

import { auth } from "../auth";

/**
 * Lets the request pass when the session cookie belongs to a user, otherwise answers 401.
 * The id of the user is kept in `response.locals.userId`: the routes read the owner from there, never from the request.
 */
export const requireAuth: RequestHandler = async (request, response, next) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(request.headers),
  });
  if (!session) {
    response.status(401).json({ error: "Not logged in" });
    return;
  }
  response.locals.userId = session.user.id;
  response.locals.user = session.user;
  next();
};
