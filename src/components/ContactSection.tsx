"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
  Send,
  Phone,
  MessageSquare,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/Icons";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = "junaidmajeed842@gmail.com";
  const phone = "+92-315-6490853";
  const whatsappUrl = "https://wa.me/923156490853";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-radial-bottom"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
          04 / Let&apos;s Connect
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight mb-6"
        >
          Have an idea or project in mind? <br />
          <span className="text-zinc-400">
            Let&apos;s build something great.
          </span>
        </motion.h2>

        {/* Narrative Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-zinc-300 text-base sm:text-lg font-light leading-relaxed mb-12"
        >
          Whether you&apos;re looking to integrate AI/LLM intelligence into your
          web stack, build scalable full-stack applications, or collaborate — my
          inbox and WhatsApp are always open.
        </motion.p>

        {/* Primary Interactive Contact Cards Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-12 text-left"
        >
          {/* Direct Email Card */}
          <div className="glass-card p-5 rounded-2xl border border-zinc-800 shadow-2xl flex flex-col justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-mono text-zinc-400">
                  Direct Email
                </div>
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-sm sm:text-base font-semibold text-zinc-100 hover:text-white transition-colors truncate block"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80 justify-end">
              <button
                onClick={handleCopyEmail}
                className={`px-3.5 py-2 rounded-xl font-mono text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  copiedEmail
                    ? "bg-white text-black shadow-md shadow-white/20"
                    : "bg-zinc-900 border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white"
                }`}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${email}`}
                className="p-2 rounded-xl bg-white text-black hover:bg-zinc-200 transition-colors shrink-0 shadow-md shadow-white/10"
                title="Send Email"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Phone / WhatsApp Card */}
          <div className="glass-card p-5 rounded-2xl border border-zinc-800 shadow-2xl flex flex-col justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shrink-0">
                <WhatsappIcon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-mono text-zinc-400">
                  Phone / WhatsApp
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm sm:text-base font-semibold text-zinc-100 hover:text-white transition-colors truncate block"
                >
                  {phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80 justify-end">
              <button
                onClick={handleCopyPhone}
                className={`px-3.5 py-2 rounded-xl font-mono text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  copiedPhone
                    ? "bg-white text-black shadow-md shadow-white/20"
                    : "bg-zinc-900 border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white"
                }`}
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Copy Phone</span>
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white text-black hover:bg-zinc-200 transition-colors shrink-0 shadow-md shadow-white/10 font-mono text-xs font-semibold flex items-center gap-1.5"
                title="Chat on WhatsApp"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Social & Location Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          {/* GitHub */}
          <a
            href="https://github.com/RanaJunaidMajeed842"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-4 rounded-xl flex items-center justify-between group hover:border-zinc-500/50 transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 group-hover:text-white transition-colors">
                <GithubIcon className="w-4 h-4" />
              </div>
              <div>
                <div className="font-heading font-medium text-sm text-white group-hover:text-zinc-200">
                  GitHub
                </div>
                <div className="text-[11px] font-mono text-zinc-400">
                  @RanaJunaidMajeed842
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/junaidmajeed842"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-4 rounded-xl flex items-center justify-between group hover:border-zinc-500/50 transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 group-hover:text-white transition-colors">
                <LinkedinIcon className="w-4 h-4" />
              </div>
              <div>
                <div className="font-heading font-medium text-sm text-white group-hover:text-zinc-200">
                  LinkedIn
                </div>
                <div className="text-[11px] font-mono text-zinc-400">
                  /in/junaidmajeed842
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* Location Badge */}
          <div className="glass-card p-4 rounded-xl flex items-center gap-3 text-left border border-zinc-800">
            <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="font-heading font-medium text-sm text-white">
                Base Location
              </div>
              <div className="text-[11px] font-mono text-zinc-400">
                Islamabad, PK (GMT+5)
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
