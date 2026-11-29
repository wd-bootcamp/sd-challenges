import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";

import { app } from "./app";
import { auth } from "./auth";
import { CardModel } from "./models/Card";

/** Acts as a logged-in user: the session lookup of Better Auth answers with this user. */
function loginAs(id: string) {
  vi.spyOn(auth.api, "getSession").mockResolvedValue({
    user: { id, name: `User ${id}` },
  } as never);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("cards API", () => {
  it("answers 401 without a login", async () => {
    vi.spyOn(auth.api, "getSession").mockResolvedValue(null);

    const response = await request(app).get("/api/cards");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: "Not logged in" });
  });

  it("answers 400 for a card without a question", async () => {
    loginAs("user-a");

    // The schema rejects the card before anything is saved, so no database is needed.
    const response = await request(app)
      .post("/api/cards")
      .send({ question: "   ", answer: "An answer" });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: "question is required" });
  });

  it("answers 404 when a user asks for the card of another user", async () => {
    loginAs("user-a");
    // The database finds nothing for this id AND this owner: the card belongs to user B.
    const findOne = vi.spyOn(CardModel, "findOne").mockResolvedValue(null);

    const response = await request(app)
      .put("/api/cards/6b0c9053c8a6139456d2f387")
      .send({ question: "q", answer: "a", topic: "", known: true });

    expect(findOne).toHaveBeenCalledWith({
      _id: "6b0c9053c8a6139456d2f387",
      userId: "user-a",
    });
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: "Card not found" });
  });
});
