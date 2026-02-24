"use client";

import { motion } from "framer-motion";
import { PartyPopper, Award, Star, Flame } from "lucide-react";

const highlights = [
  {
    icon: PartyPopper,
    title: "Unlimited Fun",
    description: "Non-stop entertainment, cultural performances, and surprises all day.",
    color: "text-[oklch(0.8_0.15_330)]",
    bg: "bg-card/50",
    border: "border-[oklch(0.8_0.15_330/0.3)]",
    iconBg: "bg-[oklch(0.8_0.15_330/0.1)]",
  },
  {
    icon: Award,
    title: "Certificates",
    description: "Participation and merit certificates for all registered participants.",
    color: "text-primary",
    bg: "bg-card/50",
    border: "border-primary/30",
    iconBg: "bg-primary/10",
  },
  {
    icon: Star,
    title: "Networking",
    description: "Connect with talented peers and industry experts under one roof.",
    color: "text-[oklch(0.8_0.12_60)]",
    bg: "bg-card/50",
    border: "border-[oklch(0.8_0.12_60/0.3)]",
    iconBg: "bg-[oklch(0.8_0.12_60/0.1)]",
  },
  {
    icon: Flame,
    title: "Live Performances",
    description: "Enjoy electrifying live music, DJ sets, and cultural showcases.",
    color: "text-[oklch(0.7_0.2_25)]",
    bg: "bg-card/50",
    border: "border-[oklch(0.7_0.2_25/0.3)]",
    iconBg: "bg-[oklch(0.7_0.2_25/0.1)]",
  },
];

export function HighlightsSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-[var(--font-orbitron)] text-sm tracking-[0.3em] uppercase text-primary">
            Why Attend
          </span>
          <h2 className="mt-3 font-[var(--font-orbitron)] text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Event Highlights
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className={`group relative rounded-xl border ${item.border} ${item.bg} p-6 backdrop-blur-sm transition-all`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${item.bg} ${item.color} transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-[var(--font-orbitron)] text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
