"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Users, Trophy, Zap } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Technical Excellence",
    description:
      "Compete in Paper Presentation, Debugging, and Web Designing.",
  },
  {
    icon: Users,
    title: "Cultural Vibrancy",
    description:
      "Express creativity through dance, singing, and cultural showcases.",
  },
  {
    icon: Trophy,
    title: "Exciting Prizes",
    description:
      "Win certificates and recognition across all events.",
  },
  {
    icon: Zap,
    title: "Networking",
    description:
      "Connect with peers, faculty, and like-minded tech enthusiasts.",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 lg:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-[var(--font-orbitron)] text-sm tracking-[0.3em] uppercase text-primary">
            About The Event
          </span>
          <h2 className="mt-3 font-[var(--font-orbitron)] text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            What is HITRON?
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
        </motion.div>

        {/* About content */}
        <motion.div
          className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">HITRON 2K26</span> is the
              flagship Techno Culture Fest organized by the{" "}
              <span className="text-primary">Department of Cognitive Systems and AIML</span>.
              This event brings together the brightest minds to compete, create,
              and celebrate the fusion of technology and culture.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              From technical battles like paper presentations and debugging
              challenges to vibrant cultural performances, HITRON has something
              for everyone. Join us and make it unforgettable!
            </p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  className="group rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/40 hover:glow-purple"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-card text-primary group-hover:border-primary/40 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[var(--font-orbitron)] text-sm font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
