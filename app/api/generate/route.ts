import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { GenerateResponseSchema } from "@/lib/schemas";
import { Flashcard } from "@/lib/types";

const RequestSchema = z.object({
  text: z.string().min(20, "Text must be at least 20 characters.").max(3000, "Text must be under 3000 characters."),
});

const client = new Anthropic();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { text } = parsed.data;

    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      system: `You are an expert educator specializing in spaced repetition and active recall.
Your job is to generate high-quality flashcards from the provided study material.

Rules:
- Each card must test ONE atomic concept
- Questions must require active recall, not simple recognition
- Avoid yes/no questions
- Prefer "How does X work?" and "What is the difference between X and Y?" over "What is X?"
- Write in clear, simple language the learner will understand
- Generate between 5 and 15 cards depending on how much content is provided`,
      tools: [
        {
          name: "create_flashcards",
          description: "Create a set of flashcards from the provided study material.",
          input_schema: {
            type: "object" as const,
            properties: {
              cards: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    front: { type: "string", description: "The question or prompt" },
                    back: { type: "string", description: "The answer or explanation" },
                    difficulty: { type: "string", enum: ["easy", "medium", "hard"] },
                    tags: { type: "array", items: { type: "string" } },
                  },
                  required: ["front", "back", "difficulty", "tags"],
                },
                minItems: 3,
                maxItems: 15,
              },
            },
            required: ["cards"],
          },
        },
      ],
      tool_choice: { type: "auto" },
      messages: [
        {
          role: "user",
          content: `Generate flashcards from the following study material:\n\n${text}`,
        },
      ],
    });

    const toolUse = response.content.find((block) => block.type === "tool_use");
    if (!toolUse || toolUse.type !== "tool_use") {
      return NextResponse.json(
        { error: "Failed to generate flashcards. Please try again." },
        { status: 500 }
      );
    }

    const validated = GenerateResponseSchema.safeParse(toolUse.input);
    if (!validated.success) {
      return NextResponse.json(
        { error: "Failed to generate flashcards. Please try again." },
        { status: 500 }
      );
    }

    const cards: Flashcard[] = validated.data.cards.map((card, index) => ({
      ...card,
      id: `card-${Date.now()}-${index}`,
    }));

    return NextResponse.json({ cards });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
