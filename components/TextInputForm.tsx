"use client";

import { useState } from "react";

type Props = {
  onGenerate: (text: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
};

export default function TextInputForm({ onGenerate, isLoading, error }: Props) {
  const [text, setText] = useState("");

  const charCount = text.length;
  const MAX = 3000;
  const isNearLimit = charCount >= 2700;
  const canSubmit = charCount >= 20 && charCount <= MAX && !isLoading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    await onGenerate(text);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isLoading}
          placeholder="Paste your notes, a textbook passage, or anything you want to study..."
          maxLength={MAX}
          className="w-full min-h-[220px] resize-y rounded-2xl border border-[#2c2c2e] bg-[#1c1c1e] text-[#f5f5f7] placeholder-[#8e8e93] p-5 text-base leading-relaxed focus:outline-none focus:border-[#6366f1] transition-colors duration-150 disabled:opacity-50"
        />
      </div>

      {/* Char count */}
      <div className="flex justify-end">
        <span className={`text-xs font-medium ${isNearLimit ? "text-red-400" : "text-[#8e8e93]"}`}>
          {charCount} / {MAX}
        </span>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full sm:w-auto sm:mx-auto px-8 py-4 rounded-2xl font-semibold text-white bg-[#6366f1] hover:bg-[#4f46e5] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 active:scale-[0.98] flex items-center justify-center gap-3 min-w-[200px]"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Generating...
          </>
        ) : (
          "Generate Flashcards"
        )}
      </button>

      {charCount > 0 && charCount < 20 && (
        <p className="text-center text-[#8e8e93] text-xs">
          Add at least {20 - charCount} more character{20 - charCount !== 1 ? "s" : ""} to generate
        </p>
      )}
    </form>
  );
}
