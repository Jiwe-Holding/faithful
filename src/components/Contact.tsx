import { useEffect, useRef, useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, Loader2, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";

/**
 * Contact page with Google Maps JavaScript API integration
 * - Uses a dynamic loader (no external package) to inject the Maps <script>
 * - Reads the API key from env: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
 * - Falls back to <iframe> if JS API fails to load
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // Maps state
  const [showMap, setShowMap] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<HTMLDivElement | null>(null);

  const FIH = { lat: -4.3857, lng: 15.4444 }; // Aéroport International de Ndjili (approx)

  // ---- Load Google Maps JS API on demand ----
  useEffect(() => {
    if (!showMap) return; // only load when user opens the map
    if (mapReady) return; // already loaded

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
    if (!apiKey) {
      setMapError("Clé Google Maps manquante. Définissez VITE_GOOGLE_MAPS_API_KEY dans votre environnement.");
      return;
    }

    // If script already present, just init
    const existing = document.querySelector<HTMLScriptElement>("script[data-google-maps-api]");
    if (existing && (window as any).google?.maps) {
      initMap();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.setAttribute("data-google-maps-api", "true");

    script.onload = () => initMap();
    script.onerror = () => setMapError("Impossible de charger Google Maps. Vérifiez la connexion et la clé API.");

    document.body.appendChild(script);

    function initMap() {
      try {
        if (!mapRef.current) return;
        const google = (window as any).google as any;
        if (!google?.maps) throw new Error("Google Maps indisponible");

        const map = new google.maps.Map(mapRef.current, {
          center: FIH,
          zoom: 13,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });

        const marker = new google.maps.Marker({
          position: FIH,
          map,
          title: "Faithful Lift — Aéroport Ndjili / FIH",
        });

        const info = new google.maps.InfoWindow({
          content:
            '<div style="font-family:sans-serif"><b>Faithful Lift</b><br/>1er Étage, Bâtiment Rond<br/>Aéroport International de Ndjili — Kinshasa</div>',
        });
        marker.addListener("click", () => info.open({ anchor: marker, map }));
        setMapReady(true);
      } catch (err: any) {
        setMapError(err?.message || "Erreur d'initialisation de la carte");
      }
    }
  }, [showMap, mapReady]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");

    try {
      const payload = {
        email: formData.email,
        message: formData.message,
        nom: formData.name,
        entreprise: formData.company,
        sendername: "faithful",
      };

      const response = await fetch("/api/notifications/mail/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setStatusMessage("Votre message a été envoyé avec succès ! Nous vous recontacterons rapidement.");
        setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "" });
      } else {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      setSubmitStatus("error");
      setStatusMessage("Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative mb-16">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2400&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 via-gray-800/75 to-gray-900/85" />
        </div>

        <div className="relative z-10 text-center py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contactez Faithful Lift</h1>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto mb-8">
              <strong>Société d'assistance en escale bien établie et en plein essor</strong> — notre équipe d'experts est disponible 24h/24 sur la plateforme de <strong>Kinshasa / FIH</strong>.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-4xl mx-auto border border-white/20">
              <p className="text-white font-medium text-lg">
                <strong>Spécialisés :</strong> Cargo Management • L&O Permits • Handling • Warehousing • Clearance
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Informations de contact</h2>
                <p className="text-gray-600 mb-6">Contact direct sur la plateforme FIH</p>

                <div className="space-y-6">
                  <InfoRow icon={<Phone className="h-6 w-6 text-teal-600" />} title="Téléphone" subtitle="+243 81 52 23 336" hint="Urgences 24/7" tone="teal" />
                  <InfoRow icon={<Mail className="h-6 w-6 text-orange-500" />} title="Email" subtitle="faithfullift@outlook.com" hint="Réponse < 24h" tone="orange" />
                  <InfoRow icon={<MapPin className="h-6 w-6 text-teal-600" />} title="Adresse — FIH" subtitle={<>
                    1er Étage, Bâtiment Rond<br />Aéroport International de Ndjili<br /><strong>Kinshasa — RDC</strong>
                  </>} hint="Position stratégique" tone="teal" />
                  <InfoRow icon={<Clock className="h-6 w-6 text-orange-500" />} title="Disponibilité" subtitle={<>
                    <strong>Opérationnel 24/7</strong><br />Bureau: Lun–Ven 8h–18h
                  </>} tone="orange" />
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-teal-600 font-medium">www.flt-cd.com</p>
                  <div className="mt-4 bg-gradient-to-r from-teal-50 to-orange-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-1">Société en plein essor</h4>
                    <p className="text-sm text-gray-700">Base solide en opérations de manutention</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Demande de devis</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TextField id="name" label="Nom complet *" value={formData.name} onChange={handleChange} required placeholder="Votre nom" />
                    <TextField id="email" type="email" label="Email *" value={formData.email} onChange={handleChange} required placeholder="votre@email.com" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TextField id="phone" type="tel" label="Téléphone" value={formData.phone} onChange={handleChange} placeholder="+243 XX XXX XX XX" />
                    <TextField id="company" label="Entreprise" value={formData.company} onChange={handleChange} placeholder="Nom de votre entreprise" />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service souhaité</label>
                    <select id="service" name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                      <option value="">Sélectionner un service spécialisé</option>
                      <optgroup label="Services Principaux Faithful Lift">
                        <option value="cargo-management">Cargo Management</option>
                        <option value="lo-permits">L&O Permits</option>
                        <option value="handling-assistance">Handling Assistance</option>
                        <option value="warehousing">Warehousing</option>
                        <option value="clearance-advises">Clearance Advises</option>
                      </optgroup>
                      <optgroup label="Services Complémentaires">
                        <option value="fret-marketing">Marketing Fret</option>
                        <option value="capacite-rendement">Capacité & Rendement</option>
                        <option value="solutions-personnalisees">Solutions personnalisées</option>
                      </optgroup>
                      <option value="autre">Autre service / consultation</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                    <textarea id="message" name="message" required rows={6} value={formData.message} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" placeholder="Décrivez votre besoin en détail..." />
                  </div>

                  {submitStatus === "success" && (
                    <AlertBox tone="success" title="Succès !" message={statusMessage} />
                  )}
                  {submitStatus === "error" && (
                    <AlertBox tone="error" title="Erreur" message={statusMessage} />
                  )}

                  <button type="submit" disabled={isSubmitting} className={`w-full py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 text-white ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-teal-600 hover:bg-teal-700"}`}>
                    {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin" /> <span>Envoi en cours...</span></> : <><Send className="h-5 w-5" /> <span>Envoyer la demande</span></>}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-16">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Notre position stratégique sur FIH</h2>
                <p className="text-gray-600 mb-6 max-w-3xl">Présence privilégiée au cœur de l'Aéroport International de Ndjili — accès direct zones cargo, facilités douanières et coordination rapprochée avec les compagnies aériennes.</p>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <button onClick={() => setShowMap((v) => !v)} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow">
                    <MapPin className="h-5 w-5" /> {showMap ? "Masquer la carte" : "Voir la carte"}
                  </button>
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${FIH.lat},${FIH.lng}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-blue-700 hover:underline">
                    Itinéraire <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Interactive map or fallback */}
              {showMap && (
                <div className="h-96">
                  {mapError ? (
                    <div className="h-full w-full flex items-center justify-center bg-gray-100 text-sm text-gray-600 p-6 text-center">
                      <p>
                        {mapError}
                        <br />
                        <span className="block mt-2">Fallback sur carte intégrée :</span>
                      </p>
                    </div>
                  ) : (
                    <div ref={mapRef} className="h-full w-full" />
                  )}
                </div>
              )}

              {/* Iframe fallback if user closed or if error shown */}
              {!showMap && (
                <div className="h-96">
                  <iframe
                    title="Aéroport International de Ndjili — Kinshasa/FIH"
                    className="w-full h-full"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${FIH.lat},${FIH.lng}&z=12&output=embed`}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==== Small UI helpers ====
function TextField({ id, label, value, onChange, placeholder, required, type = "text" }: any) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <input id={id} name={id} type={type} value={value} required={required} onChange={onChange} placeholder={placeholder} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
    </div>
  );
}

function InfoRow({ icon, title, subtitle, hint, tone = "teal" }: any) {
  const bg = tone === "teal" ? "bg-teal-100" : "bg-orange-100";
  return (
    <div className="flex items-start gap-4">
      <div className={`${bg} p-3 rounded-lg`}>{icon}</div>
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <div className="text-gray-600 font-medium">{subtitle}</div>
        {hint && <div className="text-sm text-gray-500">{hint}</div>}
      </div>
    </div>
  );
}

function AlertBox({ tone, title, message }: { tone: "success" | "error"; title: string; message: string }) {
  const isSuccess = tone === "success";
  return (
    <div className={`${isSuccess ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"} border rounded-lg p-4 flex items-start gap-3`}>
      {isSuccess ? <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" /> : <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />}
      <div>
        <p className={`${isSuccess ? "text-green-800" : "text-red-800"} font-medium`}>{title}</p>
        <p className={`${isSuccess ? "text-green-700" : "text-red-700"} text-sm`}>{message}</p>
      </div>
    </div>
  );
}
