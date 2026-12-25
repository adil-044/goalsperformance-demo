"use client";

interface StickyBookBarProps {
  visible: boolean;
  onBook: () => void;
}

export function StickyBookBar({ visible, onBook }: StickyBookBarProps) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-mist bg-paper/95 p-3 backdrop-blur-md transition duration-300 md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <button
        type="button"
        onClick={onBook}
        className="btn-primary w-full"
        tabIndex={visible ? 0 : -1}
      >
        Book a time
      </button>
    </div>
  );
}
