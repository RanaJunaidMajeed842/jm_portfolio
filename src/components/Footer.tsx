"use client";

import { ArrowUp, Terminal } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-800/80 bg-[#050505] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Brand info */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <p className="text-xs text-zinc-400 font-mono">
            &copy; {new Date().getFullYear()} Junaid Majeed. All rights reserved.
          </p>
        </div>

        {/* Middle Stack text */}
        <p className="text-xs text-zinc-400 font-mono text-center">
          Crafted with Next.js, Tailwind &amp; Framer Motion
        </p>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors flex items-center gap-1 text-xs font-mono"
          aria-label="Scroll to top"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
