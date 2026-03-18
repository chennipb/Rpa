"use client";

type Props = {
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
};

export default function NavigationControls({ onPrev, onNext, canGoPrev, canGoNext }: Props) {
  return (
    <div className="flex gap-4 justify-center mt-8">
      <button
        onClick={onPrev}
        disabled={!canGoPrev}
        className="px-6 py-3 rounded-xl font-medium transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed bg-[#2c2c2e] text-[#f5f5f7] hover:bg-[#3a3a3c] active:scale-95 min-w-[130px]"
      >
        ← Previous
      </button>
      <button
        onClick={onNext}
        disabled={!canGoNext}
        className="px-6 py-3 rounded-xl font-medium transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed bg-[#6366f1] text-white hover:bg-[#4f46e5] active:scale-95 min-w-[130px]"
      >
        Next →
      </button>
    </div>
  );
}
