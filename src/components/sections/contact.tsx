"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TextField, TextAreaField } from "@/components/ui/input";

const info = [
  { icon: Mail, label: "Email", value: "hello@cliqueeshop.com" },
  { icon: Phone, label: "Phone", value: "+1 (555) 010-0100" },
  { icon: MapPin, label: "Office", value: "123 Commerce Ave, San Francisco, CA" },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal direction="left">
            <Badge>Contact</Badge>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
              Would you like to <span className="text-gradient">start a project with us?</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-[var(--color-fg-muted)]">
              Tell us about your store and marketplace goals — we&apos;ll get back to you shortly.
            </p>

            <div className="mt-10 space-y-5">
              {info.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--overlay-soft)]">
                    <item.icon className="h-5 w-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-fg-subtle)]">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="animated-border glass-strong relative overflow-hidden rounded-[var(--radius-xl)] p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    >
                      <CheckCircle2 className="h-16 w-16 text-[var(--color-success)]" />
                    </motion.div>
                    <h3 className="mt-6 text-xl font-semibold">Message sent</h3>
                    <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
                      A member of our team will reach out shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField label="First name" name="firstName" required />
                      <TextField label="Last name" name="lastName" required />
                    </div>
                    <TextField label="Email address" type="email" name="email" required />
                    <TextField label="Company" name="company" />
                    <TextAreaField label="Tell us about your project" name="message" required />
                    <Button type="submit" size="lg" className="w-full">
                      Send message
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
