import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { createCard } from "../api";
import CardForm from "./CardForm";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("shows the error message when the API answers 400", async () => {
  // The API answers 400 with { "error": "..." }: no backend is needed for the test.
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ error: "question is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    )
  );
  render(
    <CardForm
      onAdd={async (card) => {
        await createCard(card);
      }}
    />
  );

  await userEvent.type(screen.getByLabelText("Answer"), "An answer");
  await userEvent.click(screen.getByRole("button", { name: "Add card" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "question is required"
  );
});
