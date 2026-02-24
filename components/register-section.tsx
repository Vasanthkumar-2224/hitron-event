"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { events } from "@/lib/events-data";

const departments = [
  "Cognitive Systems and AIML",
  "Information Technology",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Biomedical Engineering",
  "Other",
];

export function RegisterSection() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    department: "",
    college: "",
    selectedEvents: [] as string[],
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleEvent = (eventId: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedEvents: prev.selectedEvents.includes(eventId)
        ? prev.selectedEvents.filter((id) => id !== eventId)
        : [...prev.selectedEvents, eventId],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Build Google Form URL with prefilled data
    const googleFormUrl = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
    const params = new URLSearchParams({
      "entry.NAME_FIELD": formData.name,
      "entry.MOBILE_FIELD": formData.mobile,
      "entry.EMAIL_FIELD": formData.email,
      "entry.DEPT_FIELD": formData.department,
      "entry.COLLEGE_FIELD": formData.college,
      "entry.EVENTS_FIELD": formData.selectedEvents.join(", "),
    });

    window.open(`${googleFormUrl}?${params.toString()}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="register" className="relative py-24 lg:py-32 grid-pattern">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-[var(--font-orbitron)] text-sm tracking-[0.3em] uppercase text-primary">
            Join Us
          </span>
          <h2 className="mt-3 font-[var(--font-orbitron)] text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Register Now
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
          <p className="mt-4 text-muted-foreground">
            Fill in your details and select the events you want to participate in.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="mt-12 rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Full Name *
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                placeholder="Enter your full name"
              />
            </div>

            {/* Mobile */}
            <div>
              <label
                htmlFor="mobile"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Mobile Number *
              </label>
              <input
                id="mobile"
                type="tel"
                required
                value={formData.mobile}
                onChange={(e) =>
                  setFormData({ ...formData, mobile: e.target.value })
                }
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                placeholder="you@example.com"
              />
            </div>

            {/* Department */}
            <div>
              <label
                htmlFor="department"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Department *
              </label>
              <select
                id="department"
                required
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="" disabled>
                  Select your department
                </option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* College */}
            <div className="sm:col-span-2">
              <label
                htmlFor="college"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                College Name *
              </label>
              <input
                id="college"
                type="text"
                required
                value={formData.college}
                onChange={(e) =>
                  setFormData({ ...formData, college: e.target.value })
                }
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                placeholder="Enter your college name"
              />
            </div>
          </div>

          {/* Event selection */}
          <div className="mt-8">
            <p className="mb-4 text-sm font-medium text-foreground">
              Select Events to Participate *
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => {
                const isSelected = formData.selectedEvents.includes(event.id);
                const isTechnical = event.type === "technical";
                return (
                  <motion.button
                    key={event.id}
                    type="button"
                    onClick={() => toggleEvent(event.id)}
                    className={`flex items-center gap-3 rounded-lg border p-3 text-left text-sm transition-all ${
                      isSelected
                        ? isTechnical
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-[oklch(0.8_0.15_330)] bg-[oklch(0.8_0.15_330/0.1)] text-[oklch(0.8_0.15_330)]"
                        : "border-border bg-background text-muted-foreground hover:border-primary/30"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        isSelected
                          ? isTechnical
                            ? "border-primary bg-primary"
                            : "border-[oklch(0.8_0.15_330)] bg-[oklch(0.8_0.15_330)]"
                          : "border-muted-foreground"
                      }`}
                    >
                      {isSelected && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-background" />
                      )}
                    </div>
                    <div>
                      <span className="font-medium text-foreground">{event.title}</span>
                      <span
                        className={`ml-2 text-xs uppercase ${
                          isTechnical ? "text-primary" : "text-[oklch(0.8_0.15_330)]"
                        }`}
                      >
                        {event.type}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground glow-purple disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={
              !formData.name ||
              !formData.mobile ||
              !formData.email ||
              !formData.department ||
              formData.selectedEvents.length === 0
            }
          >
            {submitted ? (
              <>
                <CheckCircle2 className="h-5 w-5" />
                Redirecting to Google Form...
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                Register Now
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
