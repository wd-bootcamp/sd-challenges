import { useState, type FormEvent } from "react";

import type { NewCard } from "../types";

type CardFormProps = {
  onAdd: (card: Omit<NewCard, "known">) => Promise<void>;
};

export default function CardForm({ onAdd }: CardFormProps) {
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      await onAdd({
        question: String(data.get("question")),
        answer: String(data.get("answer")),
        topic: String(data.get("topic")),
      });
      setError(null);
      form.reset();
    } catch (caught) {
      // The message comes from the API, for example "question is required".
      setError((caught as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a card</h2>
      <label>
        Question
        <input name="question" />
      </label>
      <label>
        Answer
        <input name="answer" />
      </label>
      <label>
        Topic (optional)
        <input name="topic" />
      </label>
      <button type="submit">Add card</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
