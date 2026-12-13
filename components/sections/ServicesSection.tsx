import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconResolver } from "@/components/ui/IconResolver";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Service } from "@/types/portfolio";

export function ServicesSection({ services }: { services: Service[] }) {
  if (services.length === 0) return null;

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Services Offered"
          subtitle="Focused engineering services tailored for startups, product teams, and growing businesses."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service._id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-400/40 sm:p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-500/15 text-sky-600 dark:text-sky-400">
                <IconResolver name={service.icon} className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {service.description}
              </p>

              {service.benefits?.length > 0 ? (
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                  {service.benefits.map((benefit, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-auto pt-6">
                <Button href="/contact" variant="outline" className="w-full">
                  {service.ctaText || "Discuss Your Project"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
