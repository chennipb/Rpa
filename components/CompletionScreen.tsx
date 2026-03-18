"use client";

import { motion } from "framer-motion";

type Props = {
  totalCards: number;
  onStartOver: () => void;
  onNewDeck: () => void;
};

export default function CompletionScreen({ totalCards, onStartOver, onNewDeck }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center text-center px-4 py-16"
    >
      <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
        <span className="text-emerald-400 text-4xl">✓</span>
      </div>

      <h2 className="text-[#f5f5f7] text-3xl font-bold mb-2">Deck Complete!</h2>
      <p className="text-[#8e8e93] text-lg mb-10">
        You reviewed {totalCards} card{totalCards !== 1 ? "s" : ""}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
        <button
          onClick={onStartOver}
          className="flex-1 px-6 py-3 rounded-xl font-medium bg-[#2c2c2e] text-[#f5f5f7] hover:bg-[#3a3a3c] transition-all duration-150 active:scale-95"
        >
          Start Over
        </button>
        <button
          onClick={onNewDeck}
          className="flex-1 px-6 py-3 rounded-xl font-medium bg-[#6366f1] text-white hover:bg-[#4f46e5] transition-all duration-150 active:scale-95"
        >
          New Deck
        </button>
      </div>
    </motion.div>
  );
}
