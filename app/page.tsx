"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Deck } from "@/lib/types";
import TextInputForm from "@/components/TextInputForm";
import FlashcardDeck from "@/components/FlashcardDeck";

export default function Home() {
  const [view, setView] = useState<"input" | "deck">("input");
  const [deck, setDeck] = useState<Deck | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (text: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      const newDeck: Deck = {
        cards: data.cards,
        totalCards: data.cards.length,
      };

      setDeck(newDeck);
      setView("deck");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewDeck = () => {
    setDeck(null);
    setView("input");
    setError(null);
  };

  return (
    <main className="min-h-screen bg-[#0f0f0f] flex flex-col items-center justify-start px-4 py-16">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {view === "input" ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-10">
                <h1 className="text-[#f5f5f7] text-4xl font-bold tracking-tight mb-3">
                  ✦ Flashcard Generator
                </h1>
                <p className="text-[#8e8e93] text-lg">
                  Turn your notes into flashcards instantly
                </p>
              </div>

              <TextInputForm
                onGenerate={handleGenerate}
                isLoading={isLoading}
                error={error}
              />
            </motion.div>
          ) : (
            <motion.div
              key="deck"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              {deck && <FlashcardDeck deck={deck} onNewDeck={handleNewDeck} />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
