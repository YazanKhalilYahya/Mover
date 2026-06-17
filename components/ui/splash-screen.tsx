"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = 5000;
    const intervalMs = 50;
    const steps = duration / intervalMs;
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      const nextValue = Math.min(100, Math.round((current / steps) * 100));
      setProgress(nextValue);

      if (nextValue >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setIsDone(true);
        }, 280);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isDone ? (
        <motion.div
          className="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.02 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="splash-inner">
            <motion.div
              className="splash-logo-wrap"
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.92,
                y: shouldReduceMotion ? 0 : 12,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="splash-logo-mark"
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: [0, -6, 0],
                        rotate: [0, -1.5, 1.5, 0],
                        scale: [1, 1.02, 1],
                      }
                }
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/images/mover-logo.png"
                  alt="MOVER Logo"
                  width={420}
                  height={420}
                  className="splash-logo-image"
                  priority
                />
              </motion.div>

              <motion.div
                className="splash-logo-word"
                animate={shouldReduceMotion ? {} : { opacity: [0.86, 1, 0.86] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                MOVER
              </motion.div>

              <motion.p
                className="splash-tagline"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.22,
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                --- Move with confidence ---
              </motion.p>
            </motion.div>

            <div
              className="splash-progress-block"
              aria-live="polite"
            >
              <div className="splash-progress-meta">
                <span>Lädt</span>
                <span>{progress}%</span>
              </div>

              <div
                className="splash-progress-bar"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-label="Seite wird geladen"
              >
                <motion.span
                  className="splash-progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.2,
                    ease: "easeOut",
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
