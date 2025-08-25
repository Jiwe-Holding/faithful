import {
  ArrowRight,
  Plane,
  Shield,
  Users,
  Package,
  ClipboardCheck,
  Truck,
  Warehouse,
  FileCheck,
  Settings,
  Star,
  Quote,
  Building2,
  Award,
} from "lucide-react";

interface HeroProps {
  onNavigate: (section: string) => void;
}

// Color tokens — keep brand feel (teal/orange)
const brand = {
  teal: {
    50: "#E9FBF9",
    100: "#CCF5F0",
    600: "#0F9C96",
    700: "#0A7A75",
  },
  orange: {
    50: "#FFF4E8",
    100: "#FFE6CC",
    400: "#F5A623",
    500: "#F18F00",
  },
};

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="font-sans text-gray-900">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2400&auto=format&fit=crop')",
          }}
          aria-hidden
        />
        {/* Overlay with brand gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,.55) 40%, rgba(0,0,0,.75) 100%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <p className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-teal-200/90 bg-white/10 rounded-full px-3 py-1 mb-4">
              <Plane className="h-4 w-4" /> Ground Handling & Air Cargo
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              <span className="text-[color:var(--teal-400)]">FLT/RDC</span>
              <br />
              Faithful Lift — <span className="text-orange-300">Carry n Care Beyond</span>
            </h1>
            <p className="mt-6 text-lg text-gray-200 max-w-3xl mx-auto">
              Société d'assistance en escale bien établie en RDC. Spécialisée en
              <strong> Cargo Management</strong>, <strong>L&O Permits</strong>,
              <strong> Handling Assistance</strong>, <strong>Warehousing</strong> et
              <strong> Clearance Advises</strong> sur la plateforme aéroportuaire de
              Kinshasa / FIH.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate("services")}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-lg transition hover:shadow-xl"
                style={{ backgroundColor: brand.teal[600] }}
              >
                Découvrir nos services <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => onNavigate("about")}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold backdrop-blur-sm border"
                style={{
                  borderColor: brand.teal[100],
                  color: brand.teal[100],
                }}
              >
                À propos de FLT/RDC
              </button>
            </div>

            {/* Trust bar */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm max-w-2xl mx-auto">
              {[
                { icon: Shield, label: "Conformité Int'l" },
                { icon: Users, label: "Équipe 24/7" },
                { icon: Truck, label: "GSE & Manutention" },
                { icon: Warehouse, label: "Entrepôts sécurisés" },
              ].map((i, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2"
                >
                  <i.icon className="h-5 w-5 text-orange-300" />
                  <span className="text-gray-200">{i.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative corners */}
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full opacity-20" style={{ backgroundColor: brand.teal[600] }} />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20" style={{ backgroundColor: brand.orange[400] }} />
      </section>

      {/* ===== VALUE PROPS / KPIs ===== */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { k: "+10", v: "Années d'expérience" },
              { k: "24/7", v: "Disponibilité opérationnelle" },
              { k: "FIH", v: "Expertise plateforme Kinshasa" },
              { k: "100%", v: "Traçabilité & conformité" },
            ].map((card, i) => (
              <div key={i} className="rounded-xl border bg-white p-6 text-center shadow-sm">
                <p className="text-3xl font-extrabold" style={{ color: brand.teal[700] }}>
                  {card.k}
                </p>
                <p className="mt-2 text-sm text-gray-600">{card.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">Solutions clés pour votre fret</h2>
            <p className="mt-3 text-gray-600">
              Une couverture complète, de la coordination cargo aux autorisations et au
              dédouanement, avec une base solide en manutention.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Cargo Management */}
            <ServiceCard
              icon={Package}
              title="Cargo Management"
              points={[
                "Planification & coordination",
                "Suivi temps réel des expéditions",
                "Optimisation des espaces",
                "Interface compagnies aériennes",
              ]}
              badge="FIH Expert"
            />

            {/* L&O Permits */}
            <ServiceCard
              icon={ClipboardCheck}
              title="L&O Permits"
              accent="orange"
              points={[
                "Permis import/export",
                "Licences et autorisations",
                "Dossiers douaniers spécialisés",
                "Suivi administratif",
              ]}
              badge="Conformité"
            />

            {/* Handling Assistance */}
            <ServiceCard
              icon={Truck}
              title="Handling Assistance"
              points={[
                "Fret général & spécial",
                "Chargement / déchargement",
                "Transport au sol (GSE)",
                "Équipes dédiées 24/7",
              ]}
              badge="GSE"
            />

            {/* Warehousing */}
            <ServiceCard
              icon={Warehouse}
              title="Warehousing"
              accent="orange"
              points={[
                "Entrepôts sécurisés / climatisés",
                "WMS & traçabilité",
                "Consolidation / déconsolidation",
                "Inventaires & QA",
              ]}
              badge="Sécurisé"
            />

            {/* Clearance Advises */}
            <ServiceCard
              icon={FileCheck}
              title="Clearance Advises"
              points={[
                "Conseil réglementation RDC",
                "Préparation documentaire",
                "Représentation autorités",
                "Formation équipes",
              ]}
              badge="Douanes"
            />

            {/* Plus */}
            <ServiceCard
              icon={Settings}
              title="Marketing Fret & Yield"
              accent="orange"
              points={[
                "Gestion capacité & rendement",
                "Go-to-market cargo",
                "Reporting & KPI",
                "Support commercial",
              ]}
              badge="Performance"
            />
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate("services")}
              className="inline-flex items-center gap-2 rounded-xl px-8 py-3 font-semibold text-white shadow-lg"
              style={{ backgroundColor: brand.teal[600] }}
            >
              Voir tous nos services <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS & PARTNERS ===== */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">Ils nous font confiance</h2>
            <p className="mt-3 text-gray-600">
              La fiabilité de FLT/RDC se mesure à la satisfaction durable de nos
              partenaires et transitaires.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Testimonial
              tone="teal"
              quote="FLT/RDC est notre partenaire privilégié sur FIH. Leur réactivité et la qualité de leur handling optimisent nos opérations."
              author="Jean-Pierre Mukendi"
              role="Directeur des Opérations"
              company="Congo Airways"
            />
            <Testimonial
              tone="orange"
              quote="Warehousing sécurisé et conseils douaniers précis : un vrai gain de temps et de conformité pour nos flux."
              author="Marie Nkamba"
              role="Responsable Logistique"
              company="TransCargo International"
            />
          </div>

          {/* Partners */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <Partner icon={Plane} title="Congo Airways" subtitle="Compagnie nationale" />
            <Partner icon={Building2} title="Aéroport FIH" subtitle="Plateforme Kinshasa" accent="orange" />
            <Partner icon={Award} title="DG Douanes" subtitle="Autorités RDC" />
            <Partner icon={Users} title="Transitaires" subtitle="Réseau international" accent="orange" />
          </div>
        </div>
      </section>

      {/* ===== CTA STRIP ===== */}
      <section className="text-white">
        <div
          className="py-14"
          style={{ background: `linear-gradient(90deg, ${brand.teal[700]} 0%, ${brand.orange[400]} 100%)` }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Prêt à optimiser vos opérations aéroportuaires ?</h3>
              <p className="text-white/90 mt-1">Parlons de vos besoins : cargo, handling, douanes ou stockage.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+243815223336"
                className="rounded-xl px-6 py-3 font-semibold bg-white text-gray-900 text-center"
              >
                Appeler
              </a>
              <button
                onClick={() => onNavigate("contact")}
                className="rounded-xl px-6 py-3 font-semibold border border-white/70"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ===== Reusable pieces =====
function ServiceCard({
  icon: Icon,
  title,
  points,
  badge,
  accent = "teal",
}: {
  icon: any;
  title: string;
  points: string[];
  badge?: string;
  accent?: "teal" | "orange";
}) {
  const isTeal = accent === "teal";
  const border = isTeal ? brand.teal[100] : brand.orange[100];
  const chipBg = isTeal ? brand.teal[50] : brand.orange[50];
  const iconColor = isTeal ? brand.teal[600] : brand.orange[500];

  return (
    <div className="group rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ backgroundColor: chipBg }}
      >
        <Icon className="h-6 w-6" style={{ color: iconColor }} />
      </div>
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        {badge && (
          <span
            className="text-[11px] font-medium px-2 py-0.5 rounded-full"
            style={{ backgroundColor: chipBg, border: `1px solid ${border}` }}
          >
            {badge}
          </span>
        )}
      </div>
      <ul className="mt-3 space-y-2 text-sm text-gray-600">
        {points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ backgroundColor: iconColor }} />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Testimonial({
  tone = "teal",
  quote,
  author,
  role,
  company,
}: {
  tone?: "teal" | "orange";
  quote: string;
  author: string;
  role: string;
  company: string;
}) {
  const iconColor = tone === "teal" ? brand.teal[600] : brand.orange[500];
  const border = tone === "teal" ? brand.teal[100] : brand.orange[100];
  const bg = tone === "teal" ? brand.teal[50] : brand.orange[50];

  return (
    <div className="rounded-2xl p-8 border" style={{ borderColor: border, backgroundColor: "#fff" }}>
      <div className="flex items-center mb-4">
        <Quote className="h-7 w-7" style={{ color: iconColor }} />
        <div className="ml-3 flex text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
      </div>
      <p className="text-gray-700 leading-relaxed italic">“{quote}”</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ backgroundColor: bg }}>
          <Users className="h-5 w-5" style={{ color: iconColor }} />
        </div>
        <div>
          <p className="font-semibold">{author}</p>
          <p className="text-sm text-gray-600">
            {role} · <span className={tone === "teal" ? "text-teal-700" : "text-orange-700"}>{company}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Partner({ icon: Icon, title, subtitle, accent = "teal" }: any) {
  const color = accent === "teal" ? brand.teal[600] : brand.orange[500];
  const bg = accent === "teal" ? brand.teal[100] : brand.orange[100];
  return (
    <div className="text-center rounded-xl border bg-white p-6 shadow-sm">
      <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: bg }}>
        <Icon className="h-7 w-7" style={{ color }} />
      </div>
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs text-gray-600">{subtitle}</p>
    </div>
  );
}
