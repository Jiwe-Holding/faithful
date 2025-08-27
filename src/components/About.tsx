import React from "react";
import { Award, MapPin, Target, Users, CheckCircle, Plane, Shield, Briefcase, Clock, ArrowRight } from "lucide-react";

// Brand tokens to keep consistency across pages
const brand = {
  teal: { 50: "#E9FBF9", 100: "#CCF5F0", 600: "#0F9C96", 700: "#0A7A75" },
  orange: { 50: "#FFF4E8", 100: "#FFE6CC", 400: "#F5A623", 500: "#F18F00" },
};

export default function About() {
  const achievements: string[] = [
    "Société d'assistance en escale bien établie en RDC",
    "Spécialisation confirmée en marketing & ventes de fret international",
    "Expertise en gestion de la capacité et du rendement",
    "Base solide et éprouvée dans les opérations de manutention",
    "Focalisation sur la plateforme aéroportuaire de Kinshasa / FIH",
    "Services intégrés : Cargo, L&O Permits, Handling",
    "Warehousing sécurisé avec gestion informatisée",
    "Clearance Advises & procédures douanières RDC",
    "Entreprise en plein essor",
    "Partenariats durables avec acteurs majeurs du secteur",
  ];

  return (
    <div className="font-sans text-gray-900">
      {/* ===== HEADER ===== */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2400&auto=format&fit=crop')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(0,0,0,.8) 0%, rgba(0,0,0,.55) 50%, rgba(0,0,0,.8) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">À propos de Faithful Lift</h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
                          <strong>Faithful Lift</strong> — société d'assistance en escale bien établie et en plein essor
            au cœur de l'écosystème aéroportuaire congolais.
          </p>
          <div
            className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm border backdrop-blur-sm"
            style={{ borderColor: "#ffffff33" }}
          >
            <Plane className="h-4 w-4" /> Carry n Care Beyond
          </div>
        </div>
      </section>

      {/* ===== STORY + EXPERTISE ===== */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Story */}
            <article>
              <h2 className="text-3xl font-bold mb-6">Notre histoire & développement</h2>
              <div className="space-y-6 text-gray-700">
                <CardStrip title="Fondation & établissement" accent="teal">
                  Fondée en République Démocratique du Congo, <strong className="text-teal-700">Faithful Lift</strong> s'est rapidement imposée comme un acteur clé de l'assistance en escale.
                </CardStrip>
                <CardStrip title="Spécialisation stratégique" accent="orange">
                  Spécialisée dans le <em>marketing & ventes de fret international</em> et la <em>gestion de la capacité & du rendement</em>, Faithful Lift conjugue excellence opérationnelle et vision commerciale.
                </CardStrip>
                <CardStrip title="Base solide en manutention" accent="teal">
                  Une expertise construite sur le terrain : équipes formées, GSE adapté et process maîtrisés.
                </CardStrip>
                <CardStrip title="Orientation Kinshasa / FIH" accent="orange">
                  Présence privilégiée et connaissance fine des spécificités de la plateforme <strong>FIH</strong> — un hub majeur d'Afrique centrale.
                </CardStrip>
                <div className="p-4 rounded-xl" style={{ background: `linear-gradient(90deg, ${brand.teal[50]} 0%, ${brand.orange[50]} 100%)` }}>
                  <p className="text-center font-semibold text-gray-800">
                    <em style={{ color: brand.orange[500] }}>“Carry n Care Beyond”</em> — notre promesse de service.
                  </p>
                </div>
              </div>
            </article>

            {/* Expertise blocks */}
            <aside className="rounded-2xl p-8" style={{ background: `linear-gradient(135deg, ${brand.teal[50]} 0%, ${brand.orange[50]} 100%)` }}>
              <h3 className="text-2xl font-bold mb-6">Domaines d'expertise</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Expert tag="Cargo Management" color={brand.teal[600]} />
                <Expert tag="L&O Permits" color={brand.orange[500]} />
                <Expert tag="Handling Assistance" color={brand.teal[600]} />
                <Expert tag="Warehousing" color={brand.orange[500]} />
                <Expert tag="Clearance Advises" color={brand.teal[600]} />
                <Expert tag="Marketing & Yield" color={brand.orange[500]} />
              </div>

              <div className="mt-6 rounded-xl bg-white p-6">
                <h4 className="font-semibold mb-2">Valeurs fondamentales</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <Value title="Excellence" subtitle="Qualité irréprochable" tone="teal" />
                  <Value title="Fiabilité" subtitle="Engagements tenus" tone="orange" />
                  <Value title="Innovation" subtitle="Solutions modernes" tone="teal" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ===== KEY FIGURES ===== */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold">Faithful Lift en chiffres</h2>
            <p className="mt-2 text-gray-600">Des indicateurs qui reflètent notre croissance et notre excellence opérationnelle.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <Figure icon={Award} label="Bien établie" sub="Reconnaissance nationale" tone="teal" />
            <Figure icon={Users} label="En essor" sub="Croissance soutenue" tone="orange" />
            <Figure icon={Target} label="Base solide" sub="Manutention maîtrisée" tone="teal" />
            <Figure icon={MapPin} label="Focus FIH" sub="Spécialisation géographique" tone="orange" />
          </div>
        </div>
      </section>

      {/* ===== ACHIEVEMENTS + ADVANTAGE ===== */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <article>
            <h2 className="text-3xl font-bold mb-6">Nos réalisations</h2>
            <ul className="space-y-3">
              {achievements.map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: brand.teal[600] }}>
                    <CheckCircle className="h-3.5 w-3.5 text-white" />
                  </span>
                  <span className="text-gray-700">{a}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="space-y-6">
            <h2 className="text-3xl font-bold">Notre avantage concurrentiel en RDC</h2>
            <div className="rounded-2xl p-6" style={{ background: `linear-gradient(135deg, ${brand.teal[50]} 0%, ${brand.orange[50]} 100%)` }}>
              <h3 className="font-semibold text-teal-800 mb-2">Position stratégique sur FIH</h3>
              <p className="text-gray-700 mb-4">
                Implantation directe sur la plateforme de <strong>Kinshasa / FIH</strong> — accès privilégié aux zones de fret,
                relations étroites avec les autorités et connaissance fine du terrain.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <Adv label="Accès terminaux cargo" tone="teal" />
                <Adv label="Proximité autorités" tone="orange" />
                <Adv label="Réactivité 24/7" tone="teal" />
                <Adv label="Maîtrise locale" tone="orange" />
              </div>
            </div>

            <div className="rounded-2xl border p-6" style={{ borderColor: brand.teal[100] }}>
              <h3 className="font-semibold" style={{ color: brand.orange[500] }}>Société en plein essor</h3>
              <ul className="mt-3 space-y-2 text-gray-700 text-sm">
                <li>Développement continu de nouvelles solutions</li>
                <li>Investissements réguliers dans les équipements</li>
                <li>Formation permanente des équipes</li>
                <li>Extension progressive de l'offre</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* ===== CTA STRIP ===== */}
      <section className="text-white">
        <div
          className="py-12"
          style={{ background: `linear-gradient(90deg, ${brand.teal[700]} 0%, ${brand.orange[400]} 100%)` }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Envie d'en savoir plus ?</h3>
            <p className="text-white/90 mb-6">Parlons de vos besoins opérationnels sur FIH.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="mailto:faithfullift@outlook.com" className="rounded-xl px-6 py-3 font-semibold bg-white text-gray-900 inline-flex items-center justify-center gap-2">
                Nous écrire <ArrowRight className="h-5 w-5" />
              </a>
              <a href="tel:+243815223336" className="rounded-xl px-6 py-3 font-semibold border border-white/70">Nous appeler</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ===== Small reusable blocks =====
function CardStrip({ title, children, accent = "teal" }: { title: string; children: React.ReactNode; accent?: "teal" | "orange" }) {
  const color = accent === "teal" ? brand.teal[600] : brand.orange[500];
  const bg = accent === "teal" ? brand.teal[50] : brand.orange[50];
  return (
    <div className="rounded-xl p-4 border-l-4" style={{ borderLeftColor: color, backgroundColor: bg }}>
      <p className="font-semibold text-gray-900 mb-1">{title}</p>
      <p className="text-gray-700">{children}</p>
    </div>
  );
}

function Expert({ tag, color }: { tag: string; color: string }) {
  return (
    <div className="rounded-lg bg-white px-4 py-3 shadow-sm border text-sm font-medium" style={{ borderColor: "#eef2f7", color }}>
      {tag}
    </div>
  );
}

function Value({ title, subtitle, tone = "teal" }: { title: string; subtitle: string; tone?: "teal" | "orange" }) {
  const color = tone === "teal" ? brand.teal[600] : brand.orange[500];
  return (
    <div className="text-center">
      <p className="font-semibold" style={{ color }}>
        {title}
      </p>
      <p className="text-gray-600">{subtitle}</p>
    </div>
  );
}

function Figure({ icon: Icon, label, sub, tone = "teal" }: any) {
  const color = tone === "teal" ? brand.teal[600] : brand.orange[500];
  const bg = tone === "teal" ? brand.teal[100] : brand.orange[100];
  return (
    <div className="text-center rounded-xl border bg-white p-6 shadow-sm">
      <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: bg }}>
        <Icon className="h-8 w-8" style={{ color }} />
      </div>
      <p className="text-xl font-bold">{label}</p>
      <p className="text-sm text-gray-600">{sub}</p>
    </div>
  );
}

function Adv({ label, tone = "teal" }: { label: string; tone?: "teal" | "orange" }) {
  const color = tone === "teal" ? brand.teal[600] : brand.orange[500];
  return (
    <div className="rounded-lg bg-white p-3 text-sm border shadow-sm flex items-center gap-2" style={{ borderColor: "#eef2f7" }}>
      <Shield className="h-4 w-4" style={{ color }} />
      <span className="text-gray-700">{label}</span>
    </div>
  );
}
