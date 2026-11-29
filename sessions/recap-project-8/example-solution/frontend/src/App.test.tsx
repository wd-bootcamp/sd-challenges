import { render, screen } from "@testing-library/react";

import App from "./App";

it("shows the heading", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "Flashcards" })
  ).toBeInTheDocument();
});
