import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import portfolio, { localize } from "@/lib/portfolio-data";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  title: string;
  desc: string;
  useCase: string;
  cta: string;
  projectDetails?: {
    challenge: string;
    approach: string;
    outcome: string;
    role: string;
    period: string;
    collaborators: string;
    stack: string[];
    gallery: string[];
    demoUrl: string;
    sourceUrl: string;
  };
}

export function Overlay({ open, onClose, title, desc, useCase, cta, projectDetails }: OverlayProps) {
  const { t, dir, lang } = useI18n();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] bg-background/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="overlay-panel"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[210] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full max-w-xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top accent bar */}
              <div className="h-1.5 w-full bg-primary" />

              <div className="p-8 md:p-12">
                {/* Close */}
                <button
                  onClick={onClose}
                  className={cn(
                    "absolute top-6 text-muted-foreground hover:text-foreground transition-colors",
                    dir === "rtl" ? "left-6" : "right-6"
                  )}
                  aria-label={t.overlay.close}
                >
                  <X size={22} />
                </button>

                {/* Title */}
                <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4 leading-tight">
                  {title}
                </h2>

                {/* Divider */}
                <div className="w-16 h-0.5 bg-primary mb-8" />

                {/* Description */}
                <p className="font-sans text-muted-foreground text-lg leading-relaxed mb-8">
                  {desc}
                </p>

                {/* Use Case */}
                <div className="bg-secondary border border-border rounded-xl p-6 mb-10">
                  <p className="font-sans font-bold text-xs uppercase tracking-widest text-primary mb-2">
                    {projectDetails ? localize(portfolio.projectLabels.category, lang) : t.overlay.useCase}
                  </p>
                  <p className="font-sans text-foreground/90 leading-relaxed">
                    {useCase}
                  </p>
                </div>

                {projectDetails && (
                  <div className="space-y-6 mb-10">
                    {[
                      ["challenge", projectDetails.challenge],
                      ["approach", projectDetails.approach],
                      ["outcome", projectDetails.outcome],
                    ].map(([key, value]) => value && (
                      <section key={key}>
                        <h3 className="font-display text-xl mb-2">{localize(portfolio.projectLabels[key as keyof typeof portfolio.projectLabels], lang)}</h3>
                        <p className="font-sans text-muted-foreground leading-relaxed">{value}</p>
                      </section>
                    ))}

                    {(projectDetails.role || projectDetails.period || projectDetails.collaborators) && (
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-border py-5">
                        {projectDetails.role && <div><dt className="font-sans text-xs uppercase text-primary mb-1">{localize(portfolio.projectLabels.role, lang)}</dt><dd className="font-sans">{projectDetails.role}</dd></div>}
                        {projectDetails.period && <div><dt className="font-sans text-xs uppercase text-primary mb-1">{localize(portfolio.projectLabels.period, lang)}</dt><dd className="font-sans">{projectDetails.period}</dd></div>}
                        {projectDetails.collaborators && <div className="sm:col-span-2"><dt className="font-sans text-xs uppercase text-primary mb-1">{localize(portfolio.projectLabels.collaborators, lang)}</dt><dd className="font-sans">{projectDetails.collaborators}</dd></div>}
                      </dl>
                    )}

                    {projectDetails.stack.length > 0 && (
                      <section>
                        <h3 className="font-display text-xl mb-3">{localize(portfolio.projectLabels.stack, lang)}</h3>
                        <div className="flex flex-wrap gap-2">
                          {projectDetails.stack.map((item) => <span key={item} className="px-3 py-1 bg-secondary border border-border rounded-full text-sm">{item}</span>)}
                        </div>
                      </section>
                    )}

                    {projectDetails.gallery.length > 0 && (
                      <section>
                        <h3 className="font-display text-xl mb-3">{localize(portfolio.projectLabels.gallery, lang)}</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {projectDetails.gallery.map((image, index) => <img key={image} src={image} alt={`${title} ${index + 1}`} className="w-full aspect-[4/3] object-cover rounded-lg" />)}
                        </div>
                      </section>
                    )}

                    {(projectDetails.demoUrl || projectDetails.sourceUrl) && (
                      <div className="flex flex-wrap gap-4">
                        {projectDetails.demoUrl && <a href={projectDetails.demoUrl} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{localize(portfolio.projectLabels.demo, lang)}</a>}
                        {projectDetails.sourceUrl && <a href={projectDetails.sourceUrl} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{localize(portfolio.projectLabels.source, lang)}</a>}
                      </div>
                    )}
                  </div>
                )}

                {/* CTA */}
                <Link
                  href="/order"
                  onClick={onClose}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-display text-xl tracking-wider hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all rounded-sm"
                >
                  {cta}
                  <ArrowRight size={18} className={cn(dir === "rtl" && "rotate-180")} />
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
