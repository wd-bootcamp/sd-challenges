import type { ErrorRequestHandler, RequestHandler } from "express";
import { Error as MongooseError } from "mongoose";

/** Runs when no route matched. */
export const notFound: RequestHandler = (_request, response) => {
  response.status(404).json({ error: "Not found" });
};

/** Runs when a route or a middleware threw an error. Express knows it by the four parameters. */
export const errorHandler: ErrorRequestHandler = (
  err,
  _request,
  response,
  _next
) => {
  // express.json() throws a SyntaxError with status 400 for a body that is not valid JSON.
  if (err instanceof SyntaxError && "status" in err && err.status === 400) {
    response.status(400).json({ error: "Invalid JSON body" });
    return;
  }
  // mongoose rejects data that breaks the schema, for example a card without a question.
  if (err instanceof MongooseError.ValidationError) {
    // A value of the wrong type (known: "abc") is a CastError inside the ValidationError.
    const messages = Object.values(err.errors).map((error) =>
      error instanceof MongooseError.CastError
        ? `${error.path} has the wrong type`
        : error.message
    );
    response.status(400).json({ error: messages.join(", ") });
    return;
  }
  // mongoose cannot turn a value into the type of the schema.
  if (err instanceof MongooseError.CastError) {
    // An id like "abc" is not an ObjectId: no card has it.
    if (err.path === "_id") {
      response.status(404).json({ error: "Card not found" });
      return;
    }
    response.status(400).json({ error: `${err.path} has the wrong type` });
    return;
  }
  // Log the details on the server, send nothing internal to the client.
  console.error(err);
  response.status(500).json({ error: "Internal server error" });
};
