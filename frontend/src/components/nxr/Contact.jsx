import { useState, useRef } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, Zap, Loader2, Mail, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { CONTACT } from "../../config";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const empty = {
  nom: "", prenom: "", entreprise: "", email: "", telephone: "",
  typeActivite: "", typeProjet: "", budget: "", message: "",
};

const Field = ({ label, name, value, onChange, type = "text", required, placeholder, testid }) => (
  <div>
    <label className="block text-xs tracking-[0.15em] text-[#8B8895] mb-2">
      {label}{required && <span className="text-[#2563FF]"> *</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      data-testid={testid}
      className="w-full bg-[#0D0D0F] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#2563FF] focus:ring-1 focus:ring-[#2563FF] transition-colors"
    />
  </div>
);

export const Contact = () => {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const startTime = useRef(Date.now());

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const elapsed = (Date.now() - startTime.current) / 1000;
      await axios.post(`${API}/quote`, { ...form, website: honeypot, elapsed });
      toast.success("Demande envoyée !", { description: "Merci, nous revenons vers vous rapidement." });
      setForm(empty);
      startTime.current = Date.now();
    } catch (err) {
      const detail = err.response?.data?.detail;
      toast.error("Une erreur est survenue", {
        description: typeof detail === "string" ? detail : "Veuillez réessayer dans un instant.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#2563FF]/12 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 relative z-10">
        <Reveal>
          <span className="text-xs tracking-[0.3em] text-[#2563FF]">CONTACT</span>
          <h2 className="mt-4 font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.1]">
            Votre prochain site commence ici.
          </h2>
          <p className="mt-5 text-[#8B8895] max-w-md leading-relaxed">
            Vous avez un projet ou simplement besoin d'améliorer votre présence en ligne ? Parlons-en.
          </p>
          <div className="mt-10 space-y-4 max-w-md">
            <div className="flex items-start gap-4 border border-white/10 bg-[#0D0D0F] rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-[#2563FF]/10 border border-[#2563FF]/20 flex items-center justify-center shrink-0">
                <Zap size={18} className="text-[#2563FF]" />
              </div>
              <div>
                <div className="font-display font-bold text-white">Réponse rapide</div>
                <p className="text-sm text-[#8B8895] mt-1">NXR Studio vous répond dans les meilleurs délais.</p>
              </div>
            </div>
            {CONTACT.email && (
              <a href={`mailto:${CONTACT.email}`} data-testid="contact-info-email"
                className="flex items-center gap-4 border border-white/10 bg-[#0D0D0F] rounded-2xl p-5 hover:border-[#2563FF]/40 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-[#2563FF]/10 border border-[#2563FF]/20 flex items-center justify-center shrink-0">
                  <Mail size={17} className="text-[#2563FF]" />
                </div>
                <div>
                  <div className="text-xs tracking-[0.15em] text-[#8B8895]">EMAIL</div>
                  <div className="text-sm text-white mt-0.5 group-hover:text-[#2563FF] transition-colors">{CONTACT.email}</div>
                </div>
              </a>
            )}
            {CONTACT.telephone && (
              <a href={`tel:${CONTACT.telephone.replace(/\s/g, "")}`} data-testid="contact-info-phone"
                className="flex items-center gap-4 border border-white/10 bg-[#0D0D0F] rounded-2xl p-5 hover:border-[#2563FF]/40 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-[#2563FF]/10 border border-[#2563FF]/20 flex items-center justify-center shrink-0">
                  <Phone size={17} className="text-[#2563FF]" />
                </div>
                <div>
                  <div className="text-xs tracking-[0.15em] text-[#8B8895]">TÉLÉPHONE</div>
                  <div className="text-sm text-white mt-0.5 group-hover:text-[#2563FF] transition-colors">{CONTACT.telephone}</div>
                </div>
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} data-testid="contact-form" className="space-y-4">
            <div aria-hidden="true" className="absolute w-px h-px overflow-hidden opacity-0 pointer-events-none">
              <label htmlFor="website-field">Ne pas remplir</label>
              <input
                id="website-field"
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nom" name="nom" value={form.nom} onChange={onChange} required testid="field-nom" />
              <Field label="Prénom" name="prenom" value={form.prenom} onChange={onChange} required testid="field-prenom" />
            </div>
            <Field label="Entreprise" name="entreprise" value={form.entreprise} onChange={onChange} testid="field-entreprise" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} required testid="field-email" />
              <Field label="Téléphone" name="telephone" value={form.telephone} onChange={onChange} testid="field-telephone" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Type d'activité" name="typeActivite" value={form.typeActivite} onChange={onChange} placeholder="Garage, restaurant..." testid="field-activite" />
              <Field label="Type de projet" name="typeProjet" value={form.typeProjet} onChange={onChange} placeholder="Nouveau site, refonte..." testid="field-projet" />
            </div>
            <Field label="Budget approximatif" name="budget" value={form.budget} onChange={onChange} placeholder="Ex: 300 € – 500 €" testid="field-budget" />
            <div>
              <label className="block text-xs tracking-[0.15em] text-[#8B8895] mb-2">
                Message <span className="text-[#2563FF]">*</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                required
                rows={4}
                data-testid="field-message"
                placeholder="Parlez-nous de votre projet..."
                className="w-full bg-[#0D0D0F] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-[#2563FF] focus:ring-1 focus:ring-[#2563FF] transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              data-testid="contact-submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#2563FF] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-medium px-6 py-4 rounded-full transition-all duration-300 glow-blue glow-blue-hover"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <>Envoyer ma demande <ArrowRight size={18} /></>}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
