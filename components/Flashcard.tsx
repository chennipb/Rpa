"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flashcard as FlashcardType } from "@/lib/types";

type Props = {
  card: FlashcardType;
  isFlipped: boolean;
  onFlip: () => void;
  hasBeenFlipped: boolean;
};

export default function Flashcard({ card, isFlipped, onFlip, hasBeenFlipped }: Props) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setPrefersReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const difficultyColors: Record<string, string> = {
    easy: "bg-emerald-500/20 text-emerald-400",
    medium: "bg-yellow-500/20 text-yellow-400",
    hard: "bg-red-500/20 text-red-400",
  };

  if (prefersReducedMotion) {
    return (
      <div
        onClick={onFlip}
        className="relative w-full max-w-xl mx-auto cursor-pointer select-none"
        style={{ minHeight: "320px" }}
      >
        <div
          className={`absolute inset-0 rounded-2xl border flex flex-col items-center justify-center p-8 text-center transition-colors duration-150 ${
            isFlipped
              ? "bg-indigo-950/60 border-indigo-500/40"
              : "bg-[#1c1c1e] border-[#2c2c2e]"
          }`}
        >
          <p className="text-[#f5f5f7] text-xl font-medium leading-relaxed">
            {isFlipped ? card.back : card.front}
          </p>
          {!isFlipped && !hasBeenFlipped && (
            <p className="mt-6 text-[#8e8e93] text-sm">Click to reveal ↓</p>
          )}
          {isFlipped && (
            <span className={`mt-6 text-xs px-2 py-1 rounded-full font-medium ${difficultyColors[card.difficulty]}`}>
              {card.difficulty}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onFlip}
      className="relative w-full max-w-xl mx-auto cursor-pointer select-none"
      style={{ minHeight: "320px", perspective: "1200px" }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d", minHeight: "320px" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl border bg-[#1c1c1e] border-[#2c2c2e] flex flex-col items-center justify-center p-8 text-center"
          style={{ backfaceVisibility: "hidden" }}
        >
          <p className="text-[#f5f5f7] text-xl font-medium leading-relaxed">
            {card.front}
          </p>
          {!hasBeenFlipped && (
            <p className="mt-6 text-[#8e8e93] text-sm">Click to reveal ↓</p>
          )}
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl border bg-indigo-950/60 border-indigo-500/40 flex flex-col items-center justify-center p-8 text-center"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p className="text-[#f5f5f7] text-xl font-medium leading-relaxed">
            {card.back}
          </p>
          <span className={`mt-6 text-xs px-2 py-1 rounded-full font-medium ${difficultyColors[card.difficulty]}`}>
            {card.difficulty}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
