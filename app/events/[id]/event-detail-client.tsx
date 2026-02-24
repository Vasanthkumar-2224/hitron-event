"use client";

import { motion } from "framer-motion";
import type { EventDetail } from "@/lib/events-data";
import {
  FileText,
  Bug,
  Globe,
  Music,
  Mic,
  Brain,
  Users,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  FileText,
  Bug,
  Globe,
  Music,
  Mic,
  Brain,
};

export function EventDetailClient({ event }: { event: EventDetail }) {
  const Icon = iconMap[event.icon] || FileText;
  const isTechnical = event.type === "technical";
  const accentColor = isTechnical ? "primary" : "[oklch(0.8_0.15_330)]";

  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Back navigation */}
      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        <Link href="/#events">
          <motion.div
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors cursor-pointer"
            whileHover={{ x: -4 }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </motion.div>
        </Link>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl ${
              isTechnical
                ? "bg-primary/10 text-primary"
                : "bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)]"
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Icon className="h-10 w-10" />
          </motion.div>

          <motion.span
            className={`inline-block rounded-full px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] ${
              isTechnical
                ? "bg-primary/10 text-primary"
                : "bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)]"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {event.type} Event
          </motion.span>

          <motion.h1
            className="mt-4 font-[var(--font-orbitron)] text-4xl font-black text-foreground sm:text-5xl text-glow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {event.title}
          </motion.h1>

          <motion.p
            className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {event.tagline}
          </motion.p>
        </motion.div>

        {/* Info cards */}
        <motion.div
          className="mt-12 grid gap-4 sm:grid-cols-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5 backdrop-blur-sm">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${isTechnical ? "bg-primary/10 text-primary" : "bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)]"}`}>
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Team Size</p>
              <p className="font-[var(--font-orbitron)] text-lg font-bold text-foreground">
                {event.teamSize}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5 backdrop-blur-sm">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${isTechnical ? "bg-primary/10 text-primary" : "bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)]"}`}>
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Venue</p>
              <p className="font-[var(--font-orbitron)] text-lg font-bold text-foreground">
                {event.venue}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          className="mt-10 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="font-[var(--font-orbitron)] text-xl font-bold text-foreground">
            About This Event
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {event.description}
          </p>
        </motion.div>

        {/* Rules */}
        <motion.div
          className="mt-8 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="font-[var(--font-orbitron)] text-xl font-bold text-foreground">
            Rules & Regulations
          </h2>
          <ul className="mt-4 space-y-3">
            {event.rules.map((rule, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3 text-muted-foreground"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.08 }}
              >
                <CheckCircle2
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    isTechnical ? "text-primary" : "text-[oklch(0.8_0.15_330)]"
                  }`}
                />
                <span className="text-base leading-relaxed">{rule}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Register CTA */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Link href="/#register">
            <motion.div
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-lg font-bold text-primary-foreground glow-purple cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink className="h-5 w-5" />
              Register Now
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
