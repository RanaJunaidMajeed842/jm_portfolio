"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code, Cpu, Database, Server, Terminal, Sparkles, Workflow, Layers, ArrowRight } from "lucide-react";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<"all" | "web" | "ai">("all");

  const fullStackSkills = [
    { name: "React & Next.js", desc: "App Router, SSR, Server Components, Custom Hooks", icon: Code },
    { name: "Node.js & Express", desc: "REST APIs, Middleware, Async Pipelines", icon: Server },
    { name: "Supabase & PostgreSQL", desc: "Relational Schema, Row Level Security, Triggers", icon: Database },
    { name: "TypeScript & JavaScript", desc: "Strict Typing, Async/Await, Modular Architecture", icon: Terminal },
    { name: "Tailwind CSS", desc: "Custom Design Systems, Glassmorphism, Micro-Animations", icon: Layers },
  ];

  const aiSkills = [
    { name: "Python Engineering", desc: "Data structures, Scripting, Vector processing", icon: Cpu },
    { name: "RAG & Vector Search", desc: "Document Chunking, Embeddings, Contextual Retrieval", icon: Workflow },
    { name: "GitHub Models & OpenRouter", desc: "Multi-Model Orchestration, Prompt Engineering", icon: Sparkles },
    { name: "Google AI Studio & Groq", desc: "Ultra-low latency inference & API integrations", icon: Server },
    { name: "LLM Fine-Tuning & Evaluation", desc: "Grounding responses, anti-hallucination guardrails", icon: Terminal },
  ];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-black/50">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-left mb-16"
        >
          <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs tracking-wider uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-white"></span>
            03 / How I Work
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            JavaScript-rooted engineer. <br />
            <span className="text-zinc-400">Cross-trained into Python &amp; Applied AI.</span>
          </h2>
          <p className="max-w-3xl text-zinc-300 text-base sm:text-lg font-light mt-4 leading-relaxed">
            I don&apos;t treat web development and AI as separate silos. I move comfortably between building fluid full-stack applications (React, Next.js, Node.js, Supabase) and embedding intelligent ML inference layers (GitHub Models, Google AI Studio, Groq, OpenRouter, RAG).
          </p>
        </motion.div>

        {/* Filter Toggle */}
        <div className="flex items-center gap-2 mb-10 bg-zinc-900 border border-zinc-800 p-1.5 rounded-xl w-fit">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
              activeCategory === "all"
                ? "bg-white text-black shadow-md shadow-white/10"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            All Capabilities
          </button>
          <button
            onClick={() => setActiveCategory("web")}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
              activeCategory === "web"
                ? "bg-white text-black shadow-md shadow-white/10"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Full-Stack Web Core
          </button>
          <button
            onClick={() => setActiveCategory("ai")}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
              activeCategory === "ai"
                ? "bg-white text-black shadow-md shadow-white/10"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Applied AI &amp; RAG Stack
          </button>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Full-Stack Column */}
          {(activeCategory === "all" || activeCategory === "web") && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
                <div className="flex items-center gap-2 font-heading font-semibold text-xl text-white">
                  <Code className="w-5 h-5 text-white" />
                  <span>Full-Stack Web Ecosystem</span>
                </div>
                <span className="text-xs font-mono text-zinc-400">JS / TS Core</span>
              </div>

              <div className="space-y-3">
                {fullStackSkills.map((skill, i) => {
                  const IconComp = skill.icon;
                  return (
                    <div
                      key={i}
                      className="glass-card p-4 rounded-xl flex items-start gap-3.5 group hover:border-zinc-500/50"
                    >
                      <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-all">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-heading font-medium text-base text-zinc-100 group-hover:text-white transition-colors">
                          {skill.name}
                        </h4>
                        <p className="text-xs text-zinc-400 font-light mt-0.5">
                          {skill.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Applied AI Column */}
          {(activeCategory === "all" || activeCategory === "ai") && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
                <div className="flex items-center gap-2 font-heading font-semibold text-xl text-white">
                  <Cpu className="w-5 h-5 text-white" />
                  <span>Applied ML &amp; LLM Engineering</span>
                </div>
                <span className="text-xs font-mono text-zinc-400">Python &amp; RAG</span>
              </div>

              <div className="space-y-3">
                {aiSkills.map((skill, i) => {
                  const IconComp = skill.icon;
                  return (
                    <div
                      key={i}
                      className="glass-card p-4 rounded-xl flex items-start gap-3.5 group hover:border-zinc-500/50"
                    >
                      <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-all">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-heading font-medium text-base text-zinc-100 group-hover:text-white transition-colors">
                          {skill.name}
                        </h4>
                        <p className="text-xs text-zinc-400 font-light mt-0.5">
                          {skill.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>

        {/* Workflow Philosophy Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 glass-card p-6 sm:p-8 rounded-2xl border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 text-left">
            <h4 className="font-heading font-bold text-xl text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-white" />
              The AI + Full-Stack Synergy
            </h4>
            <p className="text-zinc-300 text-sm max-w-2xl font-light">
              AI model outputs are only as useful as the software surrounding them. By owning both the frontend experience and the backend RAG pipeline, I ensure seamless latency, error handling, and clean user interfaces.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-mono text-zinc-200 hover:text-white hover:border-zinc-500 transition-all flex items-center gap-2"
          >
            <span>Let&apos;s Build Together</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
