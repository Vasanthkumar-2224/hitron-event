"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Instagram } from "lucide-react";

const facultyCoordinators = [
  { name: "Dr. Alan Turing", role: "HOD, Cognitive Systems & AIML", phone: "+91 98400 12345" },
  { name: "Prof. Ada Lovelace", role: "Event Head", phone: "+91 98400 67890" },
];

const studentCoordinators = [
  { name: "Rahul Sharma", role: "President, Tech Club", phone: "+91 91234 56789" },
  { name: "Priya Menon", role: "Vice President", phone: "+91 91234 56790" },
  { name: "Karthik R", role: "General Secretary", phone: "+91 91234 56791" },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[var(--font-orbitron)] text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            {"GET IN "}
            <span className="text-primary">TOUCH</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            {"Have questions? Need help registering? Our team is available 24/7."}
          </p>
          <div className="mx-auto mt-4 h-px w-full max-w-2xl bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </motion.div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Left column - General Queries + Social */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* General Queries card */}
            <div className="rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-card">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-[var(--font-orbitron)] text-lg font-bold text-foreground">
                    General Queries
                  </h3>
                  <a
                    href="mailto:ctechppt2k26@gmail.com"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    ctechppt2k26@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp & Instagram cards side by side */}
            <div className="grid grid-cols-2 gap-4">
              <motion.a
                href="https://chat.whatsapp.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 rounded-xl border border-[oklch(0.75_0.15_145/0.3)] bg-card/80 p-6 transition-all hover:bg-[oklch(0.75_0.15_145/0.05)]"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[oklch(0.75_0.15_145/0.15)]">
                  <MessageCircle className="h-6 w-6 text-[oklch(0.75_0.15_145)]" />
                </div>
                <span className="text-sm font-semibold text-[oklch(0.75_0.15_145)]">
                  Join WhatsApp
                </span>
              </motion.a>

              <motion.a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 rounded-xl border border-[oklch(0.8_0.15_330/0.3)] bg-card/80 p-6 transition-all hover:bg-[oklch(0.8_0.15_330/0.05)]"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[oklch(0.8_0.15_330/0.15)]">
                  <Instagram className="h-6 w-6 text-[oklch(0.8_0.15_330)]" />
                </div>
                <span className="text-sm font-semibold text-[oklch(0.8_0.15_330)]">
                  Follow Insta
                </span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right column - Event Coordinators */}
          <motion.div
            className="rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-[var(--font-orbitron)] text-xl font-bold text-foreground mb-6">
              Event Coordinators
            </h3>

            {/* Faculty Coordinators */}
            <div className="mb-6">
              <h4 className="font-[var(--font-orbitron)] text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">
                Faculty Coordinators
              </h4>
              <div className="space-y-4">
                {facultyCoordinators.map((coord, i) => (
                  <motion.div
                    key={coord.name}
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div>
                      <p className="font-semibold text-foreground">{coord.name}</p>
                      <p className="text-xs text-muted-foreground">{coord.role}</p>
                    </div>
                    <a
                      href={`tel:${coord.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {coord.phone}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="h-px w-full bg-border my-5" />

            {/* Student Coordinators */}
            <div>
              <h4 className="font-[var(--font-orbitron)] text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">
                Student Coordinators
              </h4>
              <div className="space-y-4">
                {studentCoordinators.map((coord, i) => (
                  <motion.div
                    key={coord.name}
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div>
                      <p className="font-semibold text-foreground">{coord.name}</p>
                      <p className="text-xs text-muted-foreground">{coord.role}</p>
                    </div>
                    <a
                      href={`tel:${coord.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {coord.phone}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
