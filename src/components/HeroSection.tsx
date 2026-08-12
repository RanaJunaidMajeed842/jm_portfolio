"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, MapPin, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-radial-glow">
      {/* Background Decorative Glow Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-5xl pt-16 mx-auto w-full flex flex-col items-center text-center z-10">
        {/* Status Badge */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-300 mb-8 backdrop-blur-md shadow-lg shadow-black/50"
        >
          <span className="flex items-center gap-1.5 text-white font-semibold">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            Islamabad, Pakistan
          </span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-300 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            Building under NorthNode
          </span>
        </motion.div> */}

        {/* Main Name & Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white mb-6"
        >
          Junaid{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
            Majeed
          </span>
        </motion.h1>

        {/* Subtitle / Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 text-lg sm:text-2xl font-medium text-zinc-300 mb-6"
        >
          <span className="text-white font-semibold font-mono">
            AI Software Engineer
          </span>
          <span className="text-zinc-500 font-mono">&amp;</span>
          <span className="text-zinc-300">Full-Stack Developer</span>
        </motion.div>

        {/* Punchy Confident Line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl text-base sm:text-xl text-zinc-300 leading-relaxed font-light mb-10 text-balance"
        >
          Code is where I lose track of time, turning imagination into real,
          resilient software built to matter and outlast.
        </motion.p>

        {/* Action CTAs & Social Quick-Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a
            href="#projects"
            className="px-7 py-3.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-all shadow-lg shadow-white/10 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 group"
          >
            <span>Explore Real Work</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="px-7 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-medium text-sm transition-all hover:border-white/50 hover:text-white flex items-center gap-2"
          >
            <span>Let&apos;s Connect</span>
            <Mail className="w-4 h-4 text-white" />
          </a>

          <div className="flex items-center gap-2 pl-2 border-l border-zinc-800">
            <a
              href="https://github.com/RanaJunaidMajeed842"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/junaidmajeed842"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Interactive Terminal Highlight Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full max-w-3xl glass-card rounded-2xl p-4 sm:p-6 text-left shadow-2xl relative overflow-hidden"
        >
          {/* Card Top Window Controls */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-zinc-700" />
              <div className="w-3 h-3 rounded-full bg-zinc-700" />
              <div className="w-3 h-3 rounded-full bg-zinc-700" />
              <span className="ml-2 text-xs font-mono text-zinc-400">
                RanaJunaidMajeed@rjm ~ engineer-profile.ts
              </span>
            </div>
            <span className="text-[11px] font-mono text-white bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700">
              BUILD_SUCCESS
            </span>
          </div>

          {/* Snippet Code Grid */}
          <div className="font-mono text-xs sm:text-sm leading-relaxed space-y-2 text-zinc-300">
            <div className="text-zinc-500">
              // Core Philosophy: Engineering solutions, not just code snippets
            </div>
            <div>
              <span className="text-zinc-400">const</span>{" "}
              <span className="text-white font-bold">engineer</span> = &#123;
            </div>
            <div className="pl-4">
              <span className="text-zinc-400">name:</span>{" "}
              <span className="text-zinc-200">&quot;Junaid Majeed&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-zinc-400">location:</span>{" "}
              <span className="text-zinc-200">
                &quot;Islamabad, Pakistan&quot;
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-zinc-400">primaryDomain:</span> [
              <span className="text-white font-semibold">
                &quot;AI Engineering&quot;
              </span>
              ,{" "}
              <span className="text-zinc-300">
                &quot;Full-Stack Architecture&quot;
              </span>
              ],
            </div>
            <div className="pl-4">
              <span className="text-zinc-400">stack:</span> &#123;{" "}
              <span className="text-zinc-300">web:</span> [
              <span className="text-zinc-200">&quot;React&quot;</span>,{" "}
              <span className="text-zinc-200">&quot;Next.js&quot;</span>,{" "}
              <span className="text-zinc-200">&quot;Node.js&quot;</span>,{" "}
              <span className="text-zinc-200">&quot;Supabase&quot;</span>],{" "}
              <span className="text-zinc-300">ai:</span> [
              <span className="text-zinc-200">&quot;Python&quot;</span>,{" "}
              <span className="text-zinc-200">&quot;RAG&quot;</span>,{" "}
              <span className="text-zinc-200">&quot;GitHub Models&quot;</span>,{" "}
              <span className="text-zinc-200">&quot;Claude&quot;</span>] &#125;,
            </div>
            <div className="pl-4">
              <span className="text-zinc-400">mindset:</span>{" "}
              <span className="text-white">
                &quot;Obsessed with shipping real products that matter and work
                cleanly.&quot;
              </span>
            </div>
            <div>&#125;;</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
