/** What the API sends: one card. */
export type Card = {
  id: string;
  question: string;
  answer: string;
  topic: string;
  known: boolean;
};

/** What the API receives for POST (`known` is not part of it) and PUT. */
export type NewCard = {
  question: string;
  answer: string;
  topic?: string;
  known?: boolean;
};
