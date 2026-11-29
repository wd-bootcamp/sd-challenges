import useSWR from "swr";

import {
  API_URL,
  authClient,
  createCard,
  deleteCard,
  fetcher,
  updateCard,
} from "./api";
import CardForm from "./components/CardForm";
import CardItem from "./components/CardItem";
import type { Card, NewCard } from "./types";

/** The cards of the logged-in user: form and list. */
function Cards() {
  const {
    data: cards,
    error,
    isLoading,
    mutate,
  } = useSWR<Card[]>(`${API_URL}/cards`, fetcher);

  // After every change, load the list again.
  async function handleAdd(card: Omit<NewCard, "known">) {
    await createCard(card);
    await mutate();
  }
  async function handleUpdate(id: string, card: NewCard) {
    await updateCard(id, card);
    await mutate();
  }
  async function handleDelete(id: string) {
    await deleteCard(id);
    await mutate();
  }

  return (
    <>
      <CardForm onAdd={handleAdd} />
      <h2>My cards</h2>
      {isLoading && <p>Loading cards…</p>}
      {error && <p role="alert">Could not load the cards: {error.message}</p>}
      {cards && cards.length === 0 && (
        <p>No cards yet. Add your first card above.</p>
      )}
      {cards && cards.length > 0 && (
        <ul>
          {cards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default function App() {
  const { data: session, isPending, error } = authClient.useSession();

  return (
    <main>
      <h1>Flashcards</h1>
      {isPending && <p>Loading…</p>}
      {error && (
        <p role="alert">Could not reach the server. Is the backend running?</p>
      )}
      {!isPending && !session && !error && (
        <button
          type="button"
          onClick={() =>
            void authClient.signIn.social({
              provider: "github",
              // After the login GitHub sends the browser back to the page.
              callbackURL: window.location.origin,
            })
          }
        >
          Log in with GitHub
        </button>
      )}
      {session && (
        <>
          <p>
            Logged in as {session.user.name}{" "}
            <button type="button" onClick={() => void authClient.signOut()}>
              Log out
            </button>
          </p>
          <Cards />
        </>
      )}
    </main>
  );
}
