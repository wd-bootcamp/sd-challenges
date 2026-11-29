import { Router } from "express";

import { requireAuth } from "../middleware/auth";
import { CardModel, toCard } from "../models/Card";
import type { NewCard } from "../types";

export const cardsRouter = Router();

// Every card route needs a login. The owner comes from the session.
cardsRouter.use(requireAuth);

// GET /api/cards: only the cards of the logged-in user
cardsRouter.get("/", async (_request, response) => {
  const userId: string = response.locals.user.id;
  const docs = await CardModel.find({ userId });
  response.json(docs.map(toCard));
});

// POST /api/cards
cardsRouter.post("/", async (request, response) => {
  const userId: string = response.locals.user.id;
  const { question, answer, topic } = request.body as NewCard;
  // Take the three fields by name: a `userId` or `known` in the body must not get through.
  const doc = await CardModel.create({ userId, question, answer, topic });
  response.status(201).json(toCard(doc));
});

// PUT /api/cards/:id
cardsRouter.put("/:id", async (request, response) => {
  const userId: string = response.locals.user.id;
  const { question, answer, topic, known } = request.body as NewCard;
  // The filter has the owner too: a card of another user is "not found".
  const doc = await CardModel.findOne({ _id: request.params.id, userId });

  if (!doc) {
    response.status(404).json({ error: "Card not found" });
    return;
  }
  // PUT replaces all four fields. save() runs the schema rules on the whole card,
  // so a missing question is a 400 and not "keep the old one".
  doc.set({ question, answer, topic: topic ?? "", known });
  await doc.save();
  response.json(toCard(doc));
});

// DELETE /api/cards/:id
cardsRouter.delete("/:id", async (request, response) => {
  const userId: string = response.locals.user.id;
  const doc = await CardModel.findOneAndDelete({
    _id: request.params.id,
    userId,
  });

  if (!doc) {
    response.status(404).json({ error: "Card not found" });
    return;
  }
  response.status(204).end();
});
