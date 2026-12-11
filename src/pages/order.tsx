import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCreateOrder, insertOrderSchema, type OrderInput } from "@/hooks/use-orders";
import { Layout } from "@/components/layout";
import { useI18n } from "@/lib/i18n";
import portfolio, { localize } from "@/lib/portfolio-data";
import { clsx } from "clsx";

export default function Order() {
  const { toast } = useToast();
  const createOrder = useCreateOrder();
  const { t, lang } = useI18n();
  const o = portfolio.inquiry;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [artworkFiles, setArtworkFiles] = useState<File[]>([]);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);

  const form = useForm<OrderInput>({
    resolver: zodResolver(insertOrderSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      phone: "",
      projectType: "web",
      brief: "",
      budget: "",
      timeline: "",
      notes: "",
    }
  });

  const onSubmit = (data: OrderInput) => {
    createOrder.mutate(data, {
      onSuccess: () => {
        toast({ title: localize(o.successTitle, lang), description: localize(o.successMsg, lang) });
        form.reset();
        setArtworkFiles([]);
      },
      onError: (error) => {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      }
    });
  };

  const addArtworkFiles = (incomingFiles: FileList | null) => {
    if (!incomingFiles?.length) return;

    const nextFiles = Array.from(incomingFiles).filter((file) => file.type.startsWith("image/"));

    if (!nextFiles.length) {
      toast({
        title: "Images only",
        description: "Please choose image files for the reference area.",
        variant: "destructive",
      });
      return;
    }

    setArtworkFiles((current) => {
      const merged = [...current];

      nextFiles.forEach((file) => {
        const exists = merged.some(
          (existing) =>
            existing.name === file.name &&
            existing.size === file.size &&
            existing.lastModified === file.lastModified
        );

        if (!exists) {
          merged.push(file);
        }
      });

      return merged;
    });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    addArtworkFiles(event.target.files);
    event.target.value = "";
  };

  const handleFileDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDraggingFiles(false);
    addArtworkFiles(event.dataTransfer.files);
  };

  const removeArtworkFile = (fileToRemove: File) => {
    setArtworkFiles((current) => current.filter((file) => file !== fileToRemove));
  };

  if (createOrder.isSuccess) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex flex-col items-center justify-center px-6">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center bg-card border border-border p-16 rounded-2xl max-w-xl w-full shadow-2xl">
            <CheckCircle2 size={80} className="text-primary mx-auto mb-8" />
            <h2 className="font-display text-4xl md:text-5xl mb-4">{localize(o.successTitle, lang)}</h2>
            <p className="font-sans text-base md:text-lg text-muted-foreground mb-8">{localize(o.successMsg, lang)}</p>
            <button onClick={() => createOrder.reset()} className="px-8 py-3 bg-secondary text-foreground font-display text-lg md:text-xl tracking-wide rounded hover:bg-border transition-colors">
              {localize(o.submitAnother, lang)}
            </button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="pt-20 pb-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <h1 className="text-4xl md:text-6xl font-display uppercase mb-4">
              {localize(o.hero, lang)} <span className="text-primary">{localize(o.heroHighlight, lang)}</span>
            </h1>
            <p className="font-sans text-muted-foreground text-lg">{localize(o.subtitle, lang)}</p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-12 bg-card border border-border p-8 md:p-12 rounded-2xl shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

            {/* Step 1 */}
            <div className="space-y-6">
              <h3 className="font-display text-[1.8rem] md:text-3xl border-b border-border pb-4">{localize(o.step1, lang)}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.fullName, lang)}</label>
                  <input {...form.register("fullName")} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder={localize(o.fullNamePlaceholder, lang)} />
                  {form.formState.errors.fullName && <p className="text-destructive text-sm mt-1">{form.formState.errors.fullName.message}</p>}
                </div>

                <div>
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.company, lang)}</label>
                  <input {...form.register("company")} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder={localize(o.companyPlaceholder, lang)} />
                </div>

                <div>
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.email, lang)}</label>
                  <input type="email" {...form.register("email")} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder={localize(o.emailPlaceholder, lang)} />
                  {form.formState.errors.email && <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>}
                </div>

                <div>
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.phone, lang)}</label>
                  <input {...form.register("phone")} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder={localize(o.phonePlaceholder, lang)} />
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-6">
              <h3 className="font-display text-[1.8rem] md:text-3xl border-b border-border pb-4">{localize(o.step2, lang)}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.projectType, lang)}</label>
                  <select {...form.register("projectType")} className="w-full bg-background border border-border rounded-lg px-4 py-4 font-sans text-base md:text-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                    {o.projectTypes.map((type) => (
                      <option key={type.value} value={type.value}>{localize(type.label, lang)}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.brief, lang)}</label>
                  <textarea {...form.register("brief")} rows={5} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-y" placeholder={localize(o.briefPlaceholder, lang)} />
                  {form.formState.errors.brief && <p className="text-destructive text-sm mt-1">{form.formState.errors.brief.message}</p>}
                </div>

                <div>
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.budget, lang)}</label>
                  <input {...form.register("budget")} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder={localize(o.budgetPlaceholder, lang)} />
                </div>

                <div>
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.timeline, lang)}</label>
                  <select {...form.register("timeline")} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                    <option value="">—</option>
                    {o.timelineOptions.map((option) => (
                      <option key={option.value} value={option.value}>{localize(option.label, lang)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-6">
              <h3 className="font-display text-[1.8rem] md:text-3xl border-b border-border pb-4">{localize(o.step3, lang)}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.references, lang)}</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setIsDraggingFiles(true);
                    }}
                    onDragLeave={() => setIsDraggingFiles(false)}
                    onDrop={handleFileDrop}
                    className={clsx(
                      "border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer bg-background",
                      isDraggingFiles ? "border-primary bg-primary/5" : "border-border hover:border-primary"
                    )}
                  >
                    <Upload size={32} className="mx-auto mb-4 text-muted-foreground" />
                    <p className="font-sans font-bold mb-1">{localize(o.referencesCta, lang)}</p>
                    <p className="font-sans text-sm text-muted-foreground">{localize(o.referencesNote, lang)}</p>
                  </div>
                  {artworkFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {artworkFiles.map((file) => (
                        <div
                          key={`${file.name}-${file.lastModified}-${file.size}`}
                          className="flex items-center justify-between gap-4 rounded-lg border border-border bg-background px-4 py-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-sans text-sm text-foreground">{file.name}</p>
                            <p className="font-sans text-xs text-muted-foreground">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              removeArtworkFile(file);
                            }}
                            className="shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:text-primary"
                            aria-label={`Remove ${file.name}`}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block font-sans text-sm font-bold uppercase tracking-wider mb-2">{localize(o.notes, lang)}</label>
                  <textarea {...form.register("notes")} rows={3} className="w-full bg-background border border-border rounded-lg px-4 py-3 font-sans focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none" placeholder={localize(o.notesPlaceholder, lang)} />
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-muted-foreground font-sans text-sm">{localize(o.submitNote, lang)}</p>
              <button
                type="submit"
                disabled={createOrder.isPending}
                className="w-full sm:w-auto px-12 py-4 bg-primary text-primary-foreground font-display text-xl md:text-2xl tracking-wide rounded-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(242,74,29,0.4)] transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {createOrder.isPending ? (
                  <><Loader2 className="animate-spin" /> {localize(o.submitting, lang)}</>
                ) : localize(o.submit, lang)}
              </button>
            </div>
          </motion.form>
        </div>
      </section>
    </Layout>
  );
}
