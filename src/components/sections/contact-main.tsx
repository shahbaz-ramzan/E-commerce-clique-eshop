"use client";

import { useForm, ValidationError } from "@formspree/react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Mail, Phone, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { TextField, TextAreaField } from "@/components/ui/input";

export function ContactMain() {
  const [state, handleSubmit] = useForm("maqrpqrv");

  return (
    <section id="contact-form" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-(--container-max) px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
          <Reveal direction="left">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Request Free Consultation
            </h2>

            <div className="animated-border glass-strong relative mt-8 overflow-hidden rounded-[var(--radius-xl)] p-8">
              <AnimatePresence mode="wait">
                {state.succeeded ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                      }}
                    >
                      <CheckCircle2 className="h-16 w-16 text-(--color-success)" />
                    </motion.div>
                    <h3 className="mt-6 text-xl font-semibold">Message sent</h3>
                    <p className="mt-2 text-sm text-(--color-fg-muted)">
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
                    <TextField label="Your Name" name="name" required />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                    />
                    <TextField
                      label="Your Email"
                      type="email"
                      name="email"
                      required
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                    />
                    <TextAreaField
                      label="Your Message"
                      name="message"
                      required
                    />
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                    />
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={state.submitting}
                    >
                      {state.submitting ? "Sending..." : "Submit"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal
            direction="up"
            className="overflow-hidden rounded-[var(--radius-xl)] lg:mt-[4.5rem]"
          >
            <iframe
              title="Clique eShop location"
              src="https://www.google.com/maps?q=31.5097088,74.3243776&z=14&output=embed"
              className="h-[420px] w-full border-0 lg:h-full lg:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>

          <Reveal direction="right">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Get In Touch
            </h2>

            <div className="mt-8 space-y-6">
              <h3 className="text-sm font-semibold text-(--color-fg-subtle)">
                Reach Us
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-(--color-primary)" />
                  <p className="text-sm">220 Ferozpur Road, Ichra, Lahore</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 shrink-0 text-(--color-primary)" />
                  <p className="text-sm">majid@cliqueeshop.com</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 shrink-0 text-(--color-primary)" />
                  <p className="text-sm">+92 322 8406154</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-semibold text-(--color-fg-subtle)">
                Call us Today
              </h3>
              <p className="mt-2 text-2xl font-semibold">+92 322 8406154</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
