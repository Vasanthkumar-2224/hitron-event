"use client";

import { motion } from "framer-motion";
import { MessageCircle, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/50 bg-primary/10">
              <span className="font-[var(--font-orbitron)] text-xs font-bold text-primary">
                H
              </span>
            </div>
            <span className="font-[var(--font-orbitron)] text-base font-bold tracking-wider text-foreground">
              HITRON 2K26
            </span>
          </motion.div>

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Department of Cognitive Systems and AIML presents HITRON 2K26 - The Ultimate
            Techno Culture Fest.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://chat.whatsapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[oklch(0.75_0.15_145/0.3)] bg-[oklch(0.75_0.15_145/0.1)] text-[oklch(0.75_0.15_145)] hover:bg-[oklch(0.75_0.15_145/0.2)] transition-colors"
              aria-label="Join WhatsApp Group"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[oklch(0.8_0.15_330/0.3)] bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)] hover:bg-[oklch(0.8_0.15_330/0.2)] transition-colors"
              aria-label="Follow on Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>

          <div className="h-px w-full max-w-md bg-border" />

          <p className="text-xs text-muted-foreground">
            {"HITRON 2K26 - Department of Cognitive Systems and AIML"}
          </p>
        </div>
      </div>
    </footer>
  );
}
