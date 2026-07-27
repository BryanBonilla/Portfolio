"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Waypoint } from "./Waypoint";
import { Reveal } from "./Reveal";
import { SnailReceiver } from "./icons";
import { CopyButton } from "./CopyButton";
import { GitHubPanel } from "./GitHubPanel";
import { ContactForm } from "./ContactForm";
import { useLanguage } from "@/lib/LanguageContext";
import type { GitHubStats } from "@/lib/github";

export function ContactSection({ githubStats }: { githubStats: GitHubStats | null }) {
  const [answered, setAnswered] = useState(false);
  const { t } = useLanguage();
  const profile = t.profile;

  return (
    <Waypoint
      id="contact"
      bearing={t.waypoints.contact.bearing}
      title={t.waypoints.contact.title}
      subtitle={t.waypoints.contact.subtitle}
      isLast
    >
      <Reveal>
        <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:gap-8">
          <motion.button
            type="button"
            layout
            onClick={() => setAnswered(true)}
            whileHover={{ scale: answered ? 1 : 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label={answered ? "Den Den Mushi" : t.ui.tapToAnswer}
            className={`relative flex shrink-0 flex-col items-center justify-center gap-3 rounded-md border border-ink-3/70 bg-ink-2/40 p-6 pt-10 transition-colors hover:border-gold/50 ${
              answered ? "w-full sm:w-40" : "mx-auto w-full max-w-sm"
            }`}
          >
            {!answered && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{
                  opacity: [0.85, 1, 0.85],
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 0.3 },
                  scale: { duration: 0.3 },
                }}
                className="absolute -top-4 left-1/2 w-max -translate-x-1/2 -translate-y-full rounded-lg border border-ink-3 bg-ink-2 px-3 py-2 text-center shadow-lg"
              >
                <p className="whitespace-pre-line font-mono text-[0.68rem] italic leading-snug text-gold">
                  {t.ui.ringTone}
                </p>
                <span className="absolute left-1/2 top-full h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-ink-3 bg-ink-2" />
              </motion.div>
            )}

            <motion.div
              animate={
                answered
                  ? { x: 0, rotate: 0 }
                  : {
                      x: [0, -2, 2, -1.5, 1.5, 0],
                      rotate: [0, -1.5, 1.5, -1, 1, 0],
                    }
              }
              transition={
                answered
                  ? { duration: 0.3 }
                  : {
                      duration: 0.6,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "easeInOut",
                    }
              }
              className="w-full max-w-[9rem]"
            >
              <SnailReceiver className="h-auto w-full text-gold" />
            </motion.div>

            <span className="font-mono text-[0.6rem] uppercase tracking-wide text-mist/50">
              {answered ? t.ui.lineIsOpen : t.ui.tapToAnswer}
            </span>
          </motion.button>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full flex-1 rounded-md border border-ink-3/70 bg-ink-2/50 p-6 sm:p-8"
            >
              <p className="text-[1.05rem] leading-relaxed text-mist">
                {t.ui.contactIntro}
              </p>

              <div className="mt-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3 rounded-sm border border-ink-3/60 bg-ink/40 px-4 py-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2.5 text-sm text-foam hover:text-gold"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-gold/80" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <CopyButton value={profile.email} />
                </div>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-sm border border-ink-3/60 bg-ink/40 px-4 py-3 text-sm text-foam transition-colors hover:border-gold/60 hover:text-gold"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-gold/80" />
                  {profile.linkedinLabel}
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-sm border border-ink-3/60 bg-ink/40 px-4 py-3 text-sm text-foam transition-colors hover:border-gold/60 hover:text-gold"
                >
                  <Github className="h-4 w-4 shrink-0 text-gold/80" />
                  {profile.githubLabel}
                </a>

                <GitHubPanel stats={githubStats} />

                <div className="flex items-center gap-2.5 px-4 py-1 text-sm text-mist/60">
                  <MapPin className="h-4 w-4 shrink-0 text-gold/60" />
                  {profile.location}
                </div>
              </div>

              <div className="mt-8 border-t border-ink-3/60 pt-6">
                <p className="mb-4 font-mono text-[0.65rem] uppercase tracking-wide text-mist/50">
                  {t.ui.contactFormOr}
                </p>
                <ContactForm />
              </div>
            </motion.div>
          )}
        </div>
      </Reveal>
    </Waypoint>
  );
}
