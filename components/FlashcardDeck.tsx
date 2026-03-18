"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Deck } from "@/lib/types";
import Flashcard from "./Flashcard";
import NavigationControls from "./NavigationControls";
import CompletionScreen from "./CompletionScreen";

type Props = {
  deck: Deck;
  onNewDeck: () => void;
};

export default function FlashcardDeck({ deck, onNewDeck }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasBeenFlipped, setHasBeenFlipped] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
    setHasBeenFlipped(true);
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex === deck.cards.length - 1) {
      setIsComplete(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setIsFlipped(false);
      setHasBeenFlipped(false);
    }
  }, [currentIndex, deck.cards.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setIsFlipped(false);
      setHasBeenFlipped(false);
    }
  }, [currentIndex]);

  const handleStartOver = useCallback(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setHasBeenFlipped(false);
    setIsComplete(false);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (isComplete) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleFlip();
      } else if (e.key === "ArrowRight" || e.key === "l" || e.key === "L") {
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "j" || e.key === "J") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleFlip, handleNext, handlePrev, isComplete]);

  if (isComplete) {
    return (
      <CompletionScreen
        totalCards={deck.totalCards}
        onStartOver={handleStartOver}
        onNewDeck={onNewDeck}
      />
    );
  }

  const card = deck.cards[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onNewDeck}
          className="text-[#8e8e93] hover:text-[#f5f5f7] transition-colors text-sm font-medium"
        >
          ← New Deck
        </button>
        <span className="text-[#8e8e93] text-sm font-medium">
          Card {currentIndex + 1} of {deck.totalCards}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1 bg-[#2c2c2e] rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-[#6366f1] rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / deck.totalCards) * 100}%` }}
        />
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.2 }}
        >
          <Flashcard
            card={card}
            isFlipped={isFlipped}
            onFlip={handleFlip}
            hasBeenFlipped={hasBeenFlipped}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <NavigationControls
        onPrev={handlePrev}
        onNext={handleNext}
        canGoPrev={currentIndex > 0}
        canGoNext={true}
      />

      {/* Keyboard hint */}
      <p className="text-center text-[#8e8e93] text-xs mt-6">
        Space to flip · ← → to navigate
      </p>
    </motion.div>
  );
}
