"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Scale, HeartHandshake, Tv } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  story: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  icon: typeof Scale;
  badgeText: string;
}

const projects: Project[] = [
  {
    id: "jurissight",
    title: "JurisSight",
    category: "AI & Legal Tech",
    tagline:
      "RAG-Based Legal Research Platform tailored for Pakistani Jurisdiction",
    story:
      "Pakistani legal research historically suffered from fragmented case law indexes and manual citation cross-referencing. Developed initially as a final year capstone and now continuing as an active ongoing project, JurisSight leverages vector embeddings, semantic retrieval, and tailored LLM prompt structures to index Pakistani law statutes, landmark judgments, and constitutional precedents. It gives legal practitioners instant, verifiable answers backed by explicit source citations.",
    highlights: [
      "Jurisdiction-Specific RAG vector pipeline for Pakistani Case Law & Acts",
      "Strict citation generation preventing hallucinated legal precedent",
      "Clean UI for searching, comparing statutes, and saving research case files",
    ],
    tech: [
      "Python",
      "RAG Architecture",
      "Vector DB",
      "Next.js",
      "GitHub Models",
      "OpenRouter",
    ],
    githubUrl: "https://github.com/RanaJunaidMajeed842/JurisSight",
    icon: Scale,
    badgeText: "Final Year Project + Active Dev",
  },
  {
    id: "blood-konnector",
    title: "Blood Konnector",
    category: "Full-Stack Healthcare Platform",
    tagline: "High-reliability blood donation & emergency coordination network",
    story:
      "When blood shortages happen, minutes count. Blood Konnector was built to eliminate friction between donors, patients, and hospital coordinators. I designed the complete database schema, validation engine, and frontend interface — establishing zero-latency donor lookup, automated location-based matching, and strict identity validation to ensure emergency requests reach compatible donors immediately.",
    highlights: [
      "Normalized relational schema for complex donor compatibility matching",
      "Real-time request validation & urgency status workflow",
      "Mobile-responsive dashboard for quick emergency donor broadcast",
    ],
    tech: ["React", "Node.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/RanaJunaidMajeed842/Blood-Konnector",
    icon: HeartHandshake,
    badgeText: "Production Platform",
  },
  {
    id: "startonlive",
    title: "Startonlive",
    category: "Web & Companion Mobile App",
    tagline: "Real-time broadcasting & interactive media application",
    story:
      "Startonlive (startonlive.com) is a comprehensive live streaming and audience engagement platform. Built with a responsive web front-end and a companion mobile application, it enables content creators and event organizers to broadcast live streams, manage real-time viewer interactions, schedule events, and build dedicated community spaces across desktop and mobile devices.",
    highlights: [
      "Dual ecosystem: Seamless Web application + Companion Mobile Application",
      "Low-latency real-time chat, stream metrics, and audience interaction",
      "Optimized media delivery, user authentication, and profile channels",
    ],
    tech: [
      "Next.js",
      "React Native",
      "Node.js",
      "WebSockets / Live Streaming",
      "Tailwind CSS",
    ],
    liveUrl: "https://startonlive.com",
    githubUrl: "https://github.com/RanaJunaidMajeed842",
    icon: Tv,
    badgeText: "Web + Companion App",
  },
];

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<string>(projects[0].id);

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-radial-glow"
    >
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
            02 / What I Build
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Real products told as mini-stories. <br />
            <span className="text-zinc-400 font-light">
              Engineered for impact &amp; purpose.
            </span>
          </h2>
        </motion.div>

        {/* Projects Cards List */}
        <div className="space-y-12">
          {projects.map((project, index) => {
            const IconComp = project.icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden group border border-zinc-800/80 hover:border-zinc-500/50"
              >
                {/* Top Corner Glow Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:via-white/60 transition-all" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Story Content */}
                  <div className="lg:col-span-8 space-y-5">
                    {/* Category & Badge */}
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-mono font-medium flex items-center gap-1.5">
                        <IconComp className="w-3.5 h-3.5 text-white" />
                        {project.badgeText}
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">
                        {project.category}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white group-hover:text-zinc-200 transition-colors flex items-center gap-3">
                        {project.title}
                        {project.liveUrl && (
                          <span className="text-xs font-mono text-white font-normal bg-zinc-900 border border-zinc-700 px-2 py-0.5 rounded">
                            Live
                          </span>
                        )}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-300 font-mono mt-1">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Mini-Story Narrative */}
                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
                      {project.story}
                    </p>

                    {/* Key Engineering Highlights */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono uppercase text-zinc-400 tracking-wider">
                        Key Architectural Highlights:
                      </div>
                      <ul className="space-y-1.5">
                        {project.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300"
                          >
                            <span className="text-white mt-1">▸</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-4 pt-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-lg bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-all flex items-center gap-1.5 shadow-md shadow-white/10"
                        >
                          <span>Visit Live Website</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 font-mono text-xs hover:text-white hover:border-zinc-500 transition-colors flex items-center gap-1.5"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code Repository</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Tech Pills Column */}
                  <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-zinc-800 pt-6 lg:pt-0 lg:pl-8 space-y-4">
                    <div>
                      <div className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-3">
                        Technologies Used:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Impact Quote / Box */}
                    <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800 font-mono text-xs text-zinc-400 space-y-1">
                      <div className="text-white font-semibold">
                        // Focus
                      </div>
                      <div>
                        Crafted with clean APIs &amp; robust responsive UI.
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
