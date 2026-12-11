import { motion } from "framer-motion";
import { Link } from "wouter";
import { Mail, Phone, MapPin, Instagram, Link2 } from "lucide-react";
import { Layout } from "@/components/layout";
import { useI18n } from "@/lib/i18n";
import portfolio, { localize } from "@/lib/portfolio-data";

const CONTACT_ICONS: Record<string, typeof Mail> = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  instagram: Instagram,
  linkedin: Link2,
  github: Link2,
  behance: Link2,
  dribbble: Link2,
  website: Link2,
};

export default function Contact() {
  const { t, lang } = useI18n();
  const c = portfolio.contactPage;
  const visibleContacts = portfolio.contacts.filter((item) => item.visible);

  return (
    <Layout>
      <section className="pt-20 pb-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] -z-10" />

        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-[6.5rem] font-display uppercase leading-none mb-12 text-foreground"
          >
            {localize(c.hero, lang)} <span className="text-primary">{localize(c.heroHighlight, lang)}</span>
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mt-20">
            <motion.div
              initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              {visibleContacts.map((item) => {
                const Icon = CONTACT_ICONS[item.id] ?? Link2;
                return (
                  <a
                    key={item.id}
                    href={item.href || undefined}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="bg-card border border-border p-8 rounded-2xl hover:border-primary transition-colors group flex items-center gap-6"
                  >
                    <div className="w-16 h-16 shrink-0 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-colors text-primary">
                      <Icon size={28} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-[1.8rem] md:text-3xl">{item.label}</h3>
                      <p className="font-sans text-muted-foreground text-sm md:text-base break-all">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
              className="bg-card border border-border rounded-2xl overflow-hidden relative min-h-[500px]"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808018_1px,transparent_1px),linear-gradient(to_bottom,#80808018_1px,transparent_1px)] bg-[size:48px_48px]" />
              <div className="absolute bottom-10 left-10 right-10 bg-background/90 backdrop-blur-md border border-border p-8 rounded-xl z-20 shadow-2xl">
                <h4 className="font-display text-[1.8rem] md:text-3xl mb-3">{localize(c.invitation, lang)}</h4>
                <p className="font-sans text-muted-foreground mb-6">{localize(c.description, lang)}</p>
                <Link href="/order" className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground font-display text-lg rounded-sm hover:bg-primary/90 transition-colors">
                  {localize(c.projectButton, lang)}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
