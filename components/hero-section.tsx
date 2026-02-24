"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

export function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background gradient glow */}
      <div className="absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, oklch(0.7 0.2 310 / 0.25) 0%, oklch(0.5 0.15 310 / 0.1) 40%, transparent 70%)",
            transform: `translate(calc(-50% + ${mousePos.x}px), calc(-50% + ${mousePos.y}px))`,
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/30"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-20 text-center">
        {/* Department Logo - Replace /images/dept-logo.jpg with your actual logo */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <div className="relative h-24 w-24 overflow-hidden rounded-2xl border-2 border-primary/30 bg-background p-1 sm:h-32 sm:w-32">
            <Image
              src="/images/dept-logo.jpg"
              alt="Department of Cognitive Systems and AIML Logo"
              fill
              className="object-contain rounded-xl"
            />
          </div>
        </motion.div>

        {/* Department badge */}
        <motion.div
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/50 px-5 py-2.5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-primary sm:text-sm">
            Department of Cognitive Systems and AIML Presents
          </span>
        </motion.div>

        {/* Main title - HITRON_ with glow */}
        <motion.h1
          className="font-[var(--font-orbitron)] text-6xl font-black leading-none tracking-wider sm:text-8xl lg:text-9xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="text-glow text-foreground/90">HITRON</span>
          <motion.span
            className="inline-block w-4 h-2 bg-primary ml-1 mb-2 sm:w-6 sm:h-3 sm:mb-4 lg:w-8 lg:h-4 lg:mb-5"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="mt-6 text-lg text-muted-foreground sm:text-xl lg:text-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {"The Ultimate "}
          <span className="font-semibold text-foreground">Techno Culture Fest</span>
          {" of the Year."}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <motion.a
            href="#register"
            className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-semibold text-primary-foreground tracking-wider uppercase text-sm glow-purple"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now
            <ArrowRight className="h-4 w-4" />
          </motion.a>
          <motion.a
            href="#events"
            className="rounded-lg border border-border bg-secondary/50 px-8 py-3.5 font-semibold text-foreground tracking-wider uppercase text-sm hover:border-primary/40 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Events
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
