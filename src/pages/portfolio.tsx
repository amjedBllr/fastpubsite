import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout";
import { Overlay } from "@/components/overlay";
import { clsx } from "clsx";
import { useI18n } from "@/lib/i18n";
import portfolio, { localize, portfolioAsset, projectImageStyle } from "@/lib/portfolio-data";

const PROJECT_SPANS = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
];

export default function Portfolio() {
  const { t, lang } = useI18n();
  const p = portfolio.projectsPage;
  const [activeCat, setActiveCat] = useState("all");
  const [overlayId, setOverlayId] = useState<string | null>(null);

  const projects = portfolio.projects.filter((project) => project.published);
  const categories = [...new Map(projects.map((project) => [project.categoryKey, project.category])).entries()];
  const filtered = activeCat === "all"
    ? projects
    : projects.filter((project) => project.categoryKey === activeCat);
  const activeProject = projects.find((project) => project.id === overlayId) ?? null;

  return (
    <Layout>
      <section className="pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-5xl md:text-7xl font-display mb-6 uppercase">
              {localize(p.hero, lang)} <span className="text-primary">{localize(p.heroHighlight, lang)}</span>
            </h1>
            <p className="font-sans text-muted-foreground text-lg max-w-2xl">{localize(p.subtitle, lang)}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-wrap gap-3 md:gap-4 mb-16">
            {[ ["all", p.all] as const, ...categories ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveCat(key)}
                className={clsx(
                  "inline-flex items-center justify-center min-h-11 px-6 py-2 rounded-full font-sans font-bold text-sm tracking-widest uppercase transition-all duration-300",
                  activeCat === key
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card text-foreground border border-border hover:border-primary"
                )}
              >
                {localize(label, lang)}
              </button>
            ))}
          </motion.div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[300px]">
            <AnimatePresence>
              {filtered.map((item, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  onClick={() => setOverlayId(item.id)}
                  className={clsx(
                    "relative group rounded-xl overflow-hidden bg-card border border-border cursor-pointer",
                    PROJECT_SPANS[index % PROJECT_SPANS.length]
                  )}
                >
                  <img
                    src={portfolioAsset(item.coverImage)}
                    alt={localize(item.title, lang)}
                    style={projectImageStyle(item.imageHue)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />

                  {/* Peel corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-transparent via-transparent to-background/50 origin-top-right transform translate-x-full -translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 rounded-bl-3xl z-20 pointer-events-none drop-shadow-xl" />

                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 z-10">
                    <p className="font-sans text-primary font-bold text-sm tracking-widest uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">{localize(item.category, lang)}</p>
                    <p className="font-display text-3xl md:text-4xl text-white transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75">{localize(item.title, lang)}</p>
                    <p className="font-sans text-xs text-muted-foreground mt-2 translate-y-4 group-hover:translate-y-0 transition-transform delay-100">{localize(p.viewProject, lang)} →</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {projects.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-display text-3xl mb-3">{localize(p.empty, lang)}</p>
              <p className="font-sans text-muted-foreground">{localize(p.emptyHint, lang)}</p>
            </div>
          )}
        </div>
      </section>

      {/* Project overlay */}
      {activeProject && (
        <Overlay
          open={overlayId !== null}
          onClose={() => setOverlayId(null)}
          title={localize(activeProject.title, lang)}
          desc={localize(activeProject.summary, lang)}
          useCase={localize(activeProject.category, lang)}
          cta={t.nav.startOrder}
          projectDetails={{
            challenge: localize(activeProject.challenge, lang),
            approach: localize(activeProject.approach, lang),
            outcome: localize(activeProject.outcome, lang),
            role: activeProject.role,
            period: activeProject.period,
            collaborators: activeProject.collaborators,
            stack: activeProject.stack,
            gallery: activeProject.gallery.map(portfolioAsset),
            demoUrl: activeProject.demoUrl,
            sourceUrl: activeProject.sourceUrl,
          }}
        />
      )}
    </Layout>
  );
}
