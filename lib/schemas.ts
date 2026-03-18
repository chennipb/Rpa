import { z } from "zod";

export const FlashcardSchema = z.object({
  front: z.string().min(1),
  back: z.string().min(1),
  difficulty: z.enum(["easy", "medium", "hard"]),
  tags: z.array(z.string()),
});

export const GenerateResponseSchema = z.object({
  cards: z.array(FlashcardSchema).min(1).max(15),
});
