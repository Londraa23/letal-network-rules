import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { RulesHero } from "@/components/RulesHero";
import { Sidebar } from "@/components/Sidebar";
import { RuleSection } from "@/components/RuleSection";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { RuleIcon } from "@/components/icons";
import { rules } from "@/data/rules";

export const metadata: Metadata = {
  title: "Reglas del Servidor",
  description: "Normativa oficial de Letal Network. IP: letal.net",
};

export default function Home() {
  return (
    <>
      <div id="top" />
      <Header />
      <RulesHero />

      <main className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="flex flex-col gap-10 py-8 md:flex-row md:gap-16 md:py-12">
          <Sidebar />
          <div className="min-w-0 flex-1">
            {rules.map((rule) => (
              <RuleSection key={rule.slug} rule={rule} />
            ))}

            <section className="py-5">
              <div className="flex gap-3 rounded-3xl border-2 border-acid bg-acid-tint p-6 md:p-8">
                <RuleIcon icon="gavel" className="mt-0.5 h-5 w-5 flex-none text-acid" />
                <p className="text-[16px] font-semibold leading-relaxed text-ink/90">
                  Los baneos y su duración podrán variar dependiendo de la situación. Su aplicación queda
                  siempre a criterio del staff, que valorará cada caso de forma independiente.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Footer />
      </div>

      <BackToTop />
    </>
  );
}
