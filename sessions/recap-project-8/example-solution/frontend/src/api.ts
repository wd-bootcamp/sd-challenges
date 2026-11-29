import { createAuthClient } from "better-auth/react";

import type { Card, NewCard } from "./types";

// The backend allows requests from http://localhost:5173 (CORS).
export const API_URL = "http://localhost:3001/api";

// The Better Auth client: log in, log out and the session of the page. It talks to /api/auth of the API.
export const authClient = createAuthClient({
  baseURL: new URL(API_URL).origin,
  fetchOptions: { credentials: "include" },
});

/** Reads the error message of the API ({ "error": "..." }) or falls back to a general one. */
async function getErrorMessage(response: Response): Promise<string> {
  try {
    const body: { error?: string } = await response.json();
    if (body.error) return body.error;
  } catch {
    // The body is not JSON: use the general message.
  }
  return `Request failed (${response.status})`;
}

// credentials: "include" makes the browser send the session cookie to the API (another origin).
async function request(
  path: string,
  init: RequestInit = {}
): Promise<Response> {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    headers: init.body ? { "Content-Type": "application/json" } : undefined,
    ...init,
  });
  if (!response.ok) throw new Error(await getErrorMessage(response));
  return response;
}

/** The fetcher for `useSWR`. */
export async function fetcher(url: string): Promise<Card[]> {
  const response = await fetch(url, { credentials: "include" });
  if (!response.ok) throw new Error(await getErrorMessage(response));
  const data: Card[] = await response.json();
  return data;
}

export async function createCard(card: Omit<NewCard, "known">): Promise<Card> {
  const response = await request("/cards", {
    method: "POST",
    body: JSON.stringify(card),
  });
  const data: Card = await response.json();
  return data;
}

export async function updateCard(id: string, card: NewCard): Promise<Card> {
  const response = await request(`/cards/${id}`, {
    method: "PUT",
    body: JSON.stringify(card),
  });
  const data: Card = await response.json();
  return data;
}

export async function deleteCard(id: string): Promise<void> {
  await request(`/cards/${id}`, { method: "DELETE" });
}
