"use client";

import { useEffect, useState } from "react";

type VisitStep = [string, string];

export default function VisitSteps({ steps }: { steps: VisitStep[] }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [title, description] = steps[activeStep];

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveStep((step) => (step + 1) % steps.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [activeStep, isPaused, steps.length]);

  return (
    <div
      className="md:col-span-7 md:col-start-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
      }}
    >
      <div aria-live="polite" aria-atomic="true" className="visit-step min-h-52" key={activeStep}>
        <div className="flex items-start gap-6">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sun font-display text-lg text-navy-deep">
            {activeStep + 1}
          </span>
          <div>
            <p className="text-sm text-navy/65">Step {activeStep + 1} of {steps.length}</p>
            <h3 className="mt-1 font-display text-2xl text-navy">{title}</h3>
            <p className="mt-2 max-w-lg leading-relaxed text-ink/75">{description}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy/15 pt-5">
        <div className="flex gap-2" aria-label="Visit progress">
          {steps.map(([stepTitle], index) => (
            <span
              key={stepTitle}
              aria-current={index === activeStep ? "step" : undefined}
              className={`h-1.5 w-7 rounded-full transition-colors ${index === activeStep ? "bg-sun" : "bg-navy/15"}`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setActiveStep((step) => Math.max(0, step - 1))}
            disabled={activeStep === 0}
            className="rounded-full border border-navy/25 px-5 py-2 text-sm font-medium text-navy transition hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setActiveStep((step) => Math.min(steps.length - 1, step + 1))}
            disabled={activeStep === steps.length - 1}
            className="rounded-full bg-sun px-5 py-2 text-sm font-medium text-navy-deep transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
