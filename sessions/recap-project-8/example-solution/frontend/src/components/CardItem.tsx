import { useState, type FormEvent } from "react";

import type { Card, NewCard } from "../types";

type CardItemProps = {
  card: Card;
  onUpdate: (id: string, card: NewCard) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

export default function CardItem({ card, onUpdate, onDelete }: CardItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Runs a request, shows the error of the API when it fails. */
  async function run(action: () => Promise<void>): Promise<boolean> {
    try {
      await action();
      setError(null);
      return true;
    } catch (caught) {
      setError((caught as Error).message);
      return false;
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const saved = await run(() =>
      onUpdate(card.id, {
        question: String(data.get("question")),
        answer: String(data.get("answer")),
        topic: String(data.get("topic")),
        known: card.known,
      })
    );
    if (saved) setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li>
        <form onSubmit={handleSave}>
          <label>
            Question
            <input name="question" defaultValue={card.question} />
          </label>
          <label>
            Answer
            <input name="answer" defaultValue={card.answer} />
          </label>
          <label>
            Topic
            <input name="topic" defaultValue={card.topic} />
          </label>
          <button type="submit">Save</button>
          <button
            type="button"
            onClick={() => {
              setIsEditing(false);
              setError(null);
            }}
          >
            Cancel
          </button>
          {error && <p role="alert">{error}</p>}
        </form>
      </li>
    );
  }

  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={card.known}
          onChange={() =>
            run(() => onUpdate(card.id, { ...card, known: !card.known }))
          }
        />
        Known
      </label>
      <p>
        <strong>{card.question}</strong>
        {card.topic && <span className="topic"> ({card.topic})</span>}
      </p>
      <p>{card.answer}</p>
      <button type="button" onClick={() => setIsEditing(true)}>
        Edit
      </button>
      <button type="button" onClick={() => run(() => onDelete(card.id))}>
        Delete
      </button>
      {error && <p role="alert">{error}</p>}
    </li>
  );
}
