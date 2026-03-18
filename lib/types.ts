export type Flashcard = {
  id: string;
  front: string;
  back: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
};

export type Deck = {
  cards: Flashcard[];
  totalCards: number;
};
