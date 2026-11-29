import { Schema, model, type HydratedDocument } from "mongoose";

import type { Card } from "../types";

type CardDocument = {
  userId: string;
  question: string;
  answer: string;
  topic: string;
  known: boolean;
};

const cardSchema = new Schema<CardDocument>({
  // The id of the user who owns the card. It comes from the session, never from the request.
  userId: { type: String, required: true, index: true },
  question: {
    type: String,
    required: [true, "question is required"],
    trim: true,
    maxlength: [200, "question must be at most 200 characters"],
  },
  answer: {
    type: String,
    required: [true, "answer is required"],
    trim: true,
    maxlength: [500, "answer must be at most 500 characters"],
  },
  topic: {
    type: String,
    trim: true,
    maxlength: [40, "topic must be at most 40 characters"],
    default: "",
  },
  known: {
    type: Boolean,
    required: [true, "known must be true or false"],
    default: false,
  },
});

// The collection is called "cards": the lower-case plural of "Card".
export const CardModel = model("Card", cardSchema);

/** Turns a document into the plain `Card` object the API sends: `id` instead of `_id`, no `__v`, no owner. */
export function toCard(doc: HydratedDocument<CardDocument>): Card {
  return {
    id: doc.id,
    question: doc.question,
    answer: doc.answer,
    topic: doc.topic,
    known: doc.known,
  };
}
