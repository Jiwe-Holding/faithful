import {
  Package,
  FileCheck,
  Truck,
  Warehouse,
  ClipboardCheck,
  Settings,
  Users,
  Globe,
  Plane,
  Shield,
  BarChart3,
  Clock,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

// Brand tokens — consistent with Hero
const brand = {
  teal: { 50: "#E9FBF9", 100: "#CCF5F0", 600: "#0F9C96", 700: "#0A7A75" },
  orange: { 50: "#FFF4E8", 100: "#FFE6CC", 400: "#F5A623", 500: "#F18F00" },
};

const services = [
  {
    icon: Package,
    title: "Cargo Management",
    description:
      "Gestion complète et optimisée de vos opérations de fret aérien sur la plateforme FIH.",
    details: [
      "Planification & coordination",
      "Suivi temps réel des expéditions",
      "Optimisation des espaces",
      "Priorisation & urgences",
      "Interface compagnies aériennes",
      "Reporting opérationnel",
    ],
    accent: "teal",
    badge: "FIH Expert",
  },
  {
    icon: ClipboardCheck,
    title: "L&O Permits (Licences & Autorisations)",
    description:
      "Facilitation administrative complète pour l'obtention de tous vos permis et autorisations en RDC.",
    details: [
      "Permis import / export",
      "Licences de transport",
      "Autorisations douanières",
      "Sanitaires & phytosanitaires",
      "Certificats de conformité",
      "Suivi administratif",
    ],
    accent: "orange",
    badge: "Conformité",
  },
  {
    icon: Truck,
    title: "Handling Assistance",
    description:
      "Assistance complète à la manutention avec équipes expertes et équipements de pointe.",
    details: [
      "Fret général & spécial",
      "Chargement / déchargement",
      "Transport au sol (GSE)",
      "Marchandises dangereuses",
      "Express / prioritaire",
      "Équipements 24/7",
    ],
    accent: "teal",
    badge: "GSE",
  },
  {
    icon: Warehouse,
    title: "Warehousing (Entreposage)",
    description:
      "Solutions de stockage sécurisées avec gestion informatisée et services à valeur ajoutée.",
    details: [
      "Entrepôts sécurisés / climatisés",
      "WMS & traçabilité",
      "Consolidation / déconsolidation",
      "Emballage & reconditionnement",
      "Inventaires & contrôle qualité",
      "Zones dédiées sensibles",
    ],
    accent: "orange",
    badge: "Sécurisé",
  },
  {
    icon: FileCheck,
    title: "Clearance Advises (Conseil en Dédouanement)",
    description:
      "Expertise approfondie en procédures douanières et conseils stratégiques pour vos opérations.",
    details: [
      "Conseil réglementation RDC",
      "Préparation documentaire",
      "Représentation autorités",
      "Optimisation des process",
      "Formation équipes",
      "Veille réglementaire",
    ],
    accent: "teal",
    badge: "Douanes",
  },
  {
    icon: Globe,
    title: "Marketing & Ventes Fret International",
    description:
      "Stratégies ciblées et gestion des ventes pour maximiser votre présence sur le marché congolais.",
    details: [
      "Analyse marché & positionnement",
      "Stratégies commerciales",
      "CRM & relation transitaires",
      "Négociation tarifs",
      "Promotion offres cargo",
      "Reporting & KPI",
    ],
    accent: "orange",
    badge: "Performance",
  },
  {
    icon: BarChart3,
    title: "Capacité & Rendement",
    description:
      "Optimisation intelligente des ressources et maximisation de l'efficacité opérationnelle.",
    details: [
      "Planification capacités",
      "Analyse de performance",
      "Optimisation de coûts",
      "Gestion des pics",
      "Allocation ressources",
      "Tableaux de bord temps réel",
    ],
    accent: "teal",
    badge: "Yield",
  },
  {
    icon: Settings,
    title: "Solutions Personnalisées",
    description:
      "Services sur mesure adaptés aux besoins spécifiques de votre activité sur la plateforme FIH.",
    details: [
      "Audit des processus",
      "Design de solutions",
      "Intégration systèmes",
      "Formation & transfert",
      "Support continu",
      "Amélioration continue",
    ],
    accent: "orange",
    badge: "Sur-mesure",
  },
];

export default function Services() {
  return (
    <div className="font-sans text-gray-900">
      {/* ===== HEADER ===== */}
      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2400&auto=format&fit=crop')",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(0,0,0,.8) 0%, rgba(0,0,0,.55) 50%, rgba(0,0,0,.8) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Nos Services Spécialisés</h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
            Couverture complète de la chaîne logistique aéroportuaire — de la coordination cargo aux
            autorisations et au dédouanement — avec une base solide en manutention sur <strong>Kinshasa / FIH</strong>.
          </p>
          <div
            className="mt-6 inline-block rounded-xl px-4 py-2 text-sm border backdrop-blur-sm"
            style={{ borderColor: "#ffffff33" }}
          >
            Expertise principale : Cargo · L&O Permits · Handling · Warehousing · Clearance
          </div>
        </div>
      </header>

      {/* ===== SERVICES GRID ===== */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <ServiceCard key={i} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== FIH EXPERTISE ===== */}
      <section className="text-white">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 rounded-2xl"
          style={{ background: `linear-gradient(90deg, ${brand.teal[700]} 0%, ${brand.teal[600]} 100%)` }}
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold">Expertise Plateforme FIH</h2>
            <p className="mt-2 text-white/90">
              Présence permanente sur site, maîtrise réglementaire et accès direct aux zones de fret.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Feature icon={Plane} title="Position stratégique" text="Accès direct terminaux cargo & facilités douanières" />
            <Feature icon={Shield} title="Conformité" text="Réglementations RDC & standards internationaux" />
            <Feature icon={Clock} title="Réactivité 24/7" text="Intervention rapide et coordination continue" />
          </div>
        </div>
      </section>

      {/* ===== WHY FLT ===== */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">Pourquoi choisir Faithful Lift ?</h2>
            <p className="mt-3 text-gray-600">
              Société bien établie et en plein essor, avec fondations robustes en handling et excellence opérationnelle.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Why icon={Package} title="Expertise Cargo" text="Gestion optimisée du fret" />
            <Why icon={BarChart3} title="Capacité & Yield" text="Efficience et performance" accent="orange" />
            <Why icon={Users} title="Équipe dédiée" text="Compétences certifiées" />
            <Why icon={ClipboardCheck} title="Process conformes" text="Certifications & traçabilité" accent="orange" />
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="text-white">
        <div
          className="py-12"
          style={{ background: `linear-gradient(90deg, ${brand.teal[700]} 0%, ${brand.orange[400]} 100%)` }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Besoin d'un service personnalisé ?</h3>
            <p className="text-white/90 mb-6">Nos experts étudient vos besoins et proposent une solution adaptée à FIH.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="mailto:faithfullift@outlook.com"
                className="rounded-xl px-6 py-3 font-semibold bg-white text-gray-900 inline-flex items-center justify-center gap-2"
              >
                Écrire aux experts <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="tel:+243815223336"
                className="rounded-xl px-6 py-3 font-semibold border border-white/70"
              >
                Appeler maintenant
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ===== Reusable components =====
function ServiceCard({ icon: Icon, title, description, details, accent = "teal", badge }: any) {
  const isTeal = accent === "teal";
  const border = isTeal ? brand.teal[100] : brand.orange[100];
  const chipBg = isTeal ? brand.teal[50] : brand.orange[50];
  const iconColor = isTeal ? brand.teal[600] : brand.orange[500];

  return (
    <article className="rounded-2xl border bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: chipBg }}>
          <Icon className="h-8 w-8" style={{ color: iconColor }} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold">{title}</h3>
            {badge && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: chipBg, border: `1px solid ${border}` }}>
                {badge}
              </span>
            )}
          </div>
          <p className="mt-1 text-gray-600">{description}</p>
        </div>
      </div>

      <div className="mt-6 border-t pt-6" style={{ borderColor: "#f1f5f9" }}>
        <h4 className="font-semibold mb-3">Services inclus :</h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-gray-700">
          {details.map((d: string, i: number) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 mt-0.5" style={{ color: iconColor }} />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Feature({ icon: Icon, title, text }: any) {
  return (
    <div className="rounded-xl p-6 bg-white/10 backdrop-blur-sm">
      <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3 bg-white/20">
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-white/90 mt-1">{text}</p>
    </div>
  );
}

function Why({ icon: Icon, title, text, accent = "teal" }: any) {
  const color = accent === "teal" ? brand.teal[600] : brand.orange[500];
  const bg = accent === "teal" ? brand.teal[100] : brand.orange[100];
  return (
    <div className="text-center rounded-xl border bg-white p-6 shadow-sm">
      <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: bg }}>
        <Icon className="h-7 w-7" style={{ color }} />
      </div>
      <p className="font-semibold">{title}</p>
      <p className="text-sm text-gray-600 mt-1">{text}</p>
    </div>
  );
}
