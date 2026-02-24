"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FileText,
  Bug,
  Globe,
  Music,
  Mic,
  Brain,
  Users,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { technicalEvents, nonTechnicalEvents, type EventDetail } from "@/lib/events-data";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  FileText,
  Bug,
  Globe,
  Music,
  Mic,
  Brain,
};

function EventCard({ event, index }: { event: EventDetail; index: number }) {
  const Icon = iconMap[event.icon] || FileText;

  return (
    <motion.div
      className="group relative overflow-hidden rounded-xl border border-border bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
    >
      {/* Top accent bar */}
      <div
        className={`h-1 w-full ${
          event.type === "technical"
            ? "bg-primary"
            : "bg-[oklch(0.8_0.15_330)]"
        }`}
      />

      <div className="p-6">
        {/* Icon and type badge */}
        <div className="flex items-start justify-between">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              event.type === "technical"
                ? "bg-primary/10 text-primary"
                : "bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)]"
            } transition-colors group-hover:scale-110`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
              event.type === "technical"
                ? "bg-primary/10 text-primary"
                : "bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)]"
            }`}
          >
            {event.type}
          </span>
        </div>

        {/* Title and tagline */}
        <h3 className="mt-4 font-[var(--font-orbitron)] text-lg font-bold text-foreground">
          {event.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {event.tagline}
        </p>

        {/* Meta info */}
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {event.teamSize}
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {event.venue.split(" - ")[0]}
          </div>
        </div>

        {/* View details button */}
        <Link href={`/events/${event.id}`} target="_blank">
          <motion.div
            className={`mt-5 flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
              event.type === "technical"
                ? "border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
                : "border-[oklch(0.8_0.15_330/0.3)] bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)] hover:bg-[oklch(0.8_0.15_330/0.2)]"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ExternalLink className="h-4 w-4" />
            View Details
          </motion.div>
        </Link>
      </div>
    </motion.div>
  );
}

export function EventsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="events" className="relative py-24 lg:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-[var(--font-orbitron)] text-sm tracking-[0.3em] uppercase text-primary">
            Explore
          </span>
          <h2 className="mt-3 font-[var(--font-orbitron)] text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Our Events
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
        </motion.div>

        {/* Technical Events */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-primary/20" />
            <h3 className="font-[var(--font-orbitron)] text-xl font-bold tracking-wider text-primary">
              Technical Events
            </h3>
            <div className="h-px flex-1 bg-primary/20" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {technicalEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Non-Technical Events */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.2 }}
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[oklch(0.8_0.15_330/0.3)]" />
            <h3 className="font-[var(--font-orbitron)] text-xl font-bold tracking-wider text-[oklch(0.8_0.15_330)]">
              Non-Technical Events
            </h3>
            <div className="h-px flex-1 bg-[oklch(0.8_0.15_330/0.3)]" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {nonTechnicalEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
