"use client";

import { motion } from "framer-motion";
import { Sparkles, Cpu, Rocket, CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    {
      title: "Mindset Over Buzzwords",
      description:
        "I don't just wrapper APIs or copy templates. I dissect full-stack mechanics and LLM internals to build software that is dependable, performant, and real.",
      icon: Cpu,
    },
    {
      title: "Craft & Drive to Ship",
      description:
        "From complex PostgreSQL schema designs to fine-tuned RAG vector retrievals, my satisfaction comes from seeing users interact with tools that solve immediate pain points.",
      icon: Rocket,
    },
    {
      title: "Building Under NorthNode",
      description:
        "Collaborating and building under the NorthNode banner — exploring creative software frontiers, experimental AI applications, and community platforms.",
      icon: Sparkles,
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-black/40">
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
            01 / Story &amp; Identity
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Turning imagination into something real — <br className="hidden sm:inline" />
            <span className="text-zinc-400">built to matter and outlast.</span>
          </h2>
        </motion.div>

        {/* Two-Column Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Prose Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-zinc-300 text-base sm:text-lg leading-relaxed font-light"
          >
            <p>
              Computers and machines were always a source of attraction for me since I was born. For me, <strong className="text-white font-medium">code gives me the power to turn imagination into something real</strong>. I build things that matter — things meant to outlast me, and to keep benefiting people long after I&apos;m gone.
            </p>
            <p>
              As an <strong className="text-white font-medium">AI Software Engineer</strong> based in Islamabad, Pakistan, my journey started with deep roots in JavaScript and modern web development (React, Next.js, Node.js). As artificial intelligence transformed technology, I expanded into Python, vector retrieval pipelines, domain-specific RAG architectures, and multi-model LLM orchestration.
            </p>
            <p>
              Whether I&apos;m building something for a client or engineering mission-critical applications like legal search and blood donation networks, my focus remains unchanged: <span className="text-white font-normal">clean schemas, high responsiveness, and human-centric software.</span>
            </p>

            {/* Quick Principles List */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-zinc-200 bg-zinc-900/80 p-3 rounded-lg border border-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                <span>Deterministic APIs + LLM Reasoning</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-200 bg-zinc-900/80 p-3 rounded-lg border border-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                <span>Strict TypeScript &amp; Relational Schemas</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-200 bg-zinc-900/80 p-3 rounded-lg border border-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                <span>Mobile-First Responsive Layouts</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-200 bg-zinc-900/80 p-3 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />
                <span>Practical Applied AI Solutions</span>
              </div>
            </div>
          </motion.div>

          {/* Cards Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-xl flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-all">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-white mb-1 group-hover:text-zinc-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
