import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, LogOut, RefreshCw, Inbox, ArrowLeft, Lock, Mail, Phone, Briefcase, Wallet, Check, Undo2 } from "lucide-react";
import { Logo } from "@/components/nxr/Logo";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const authHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem("nxr_admin_token")}` });

const LoginForm = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem("nxr_admin_token", data.token);
      onSuccess();
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Email ou mot de passe incorrect");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8"><Logo /></div>
        <form onSubmit={submit} data-testid="admin-login-form"
          className="bg-[#0D0D0F] border border-white/10 rounded-2xl p-8 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#2563FF]/10 border border-[#2563FF]/20 flex items-center justify-center">
              <Lock size={18} className="text-[#2563FF]" />
            </div>
            <div>
              <h1 className="font-display font-bold text-white text-lg">Espace admin</h1>
              <p className="text-xs text-[#8B8895]">Accès réservé — demandes de devis</p>
            </div>
          </div>
          <div>
            <label className="block text-xs tracking-[0.15em] text-[#8B8895] mb-2">EMAIL</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              data-testid="admin-email-input"
              className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#2563FF] transition-colors" />
          </div>
          <div>
            <label className="block text-xs tracking-[0.15em] text-[#8B8895] mb-2">MOT DE PASSE</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              data-testid="admin-password-input"
              className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#2563FF] transition-colors" />
          </div>
          {error && <p data-testid="admin-login-error" className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={loading} data-testid="admin-login-submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#2563FF] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-medium px-6 py-3.5 rounded-full transition-colors">
            {loading ? <Loader2 size={18} className="animate-spin" /> : "Se connecter"}
          </button>
          <Link to="/" className="block text-center text-xs text-[#8B8895] hover:text-[#2563FF] transition-colors">
            ← Retour au site
          </Link>
        </form>
      </div>
    </div>
  );
};

const QuoteCard = ({ q, onToggle }) => (
  <div data-testid="quote-card"
    className={`bg-[#0D0D0F] border rounded-2xl p-6 transition-colors ${
      q.traite ? "border-white/5 opacity-70" : "border-white/10 hover:border-[#2563FF]/30"
    }`}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        <div>
          <div className="font-display font-bold text-white">{q.prenom} {q.nom}</div>
          {q.entreprise && <div className="text-sm text-[#8B8895]">{q.entreprise}</div>}
        </div>
        {q.traite ? (
          <span data-testid="quote-badge-traite" className="text-[0.65rem] tracking-[0.15em] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-3 py-1">
            TRAITÉ
          </span>
        ) : (
          <span data-testid="quote-badge-nouveau" className="text-[0.65rem] tracking-[0.15em] text-[#2563FF] bg-[#2563FF]/10 border border-[#2563FF]/20 rounded-full px-3 py-1">
            NOUVEAU
          </span>
        )}
      </div>
      <span className="text-xs text-[#8B8895] bg-white/5 rounded-full px-3 py-1">
        {new Date(q.created_at).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}
      </span>
    </div>
    <div className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
      <div className="flex items-center gap-2 text-[#8B8895]"><Mail size={14} className="text-[#2563FF]" /> {q.email}</div>
      {q.telephone && <div className="flex items-center gap-2 text-[#8B8895]"><Phone size={14} className="text-[#2563FF]" /> {q.telephone}</div>}
      {(q.typeActivite || q.typeProjet) && (
        <div className="flex items-center gap-2 text-[#8B8895]">
          <Briefcase size={14} className="text-[#2563FF]" /> {[q.typeActivite, q.typeProjet].filter(Boolean).join(" — ")}
        </div>
      )}
      {q.budget && <div className="flex items-center gap-2 text-[#8B8895]"><Wallet size={14} className="text-[#2563FF]" /> {q.budget}</div>}
    </div>
    <p className="mt-4 text-sm text-white/80 leading-relaxed bg-[#050505] border border-white/5 rounded-xl px-4 py-3">
      {q.message}
    </p>
    {q.email_envoye === false && (
      <p data-testid="quote-email-warning" className="mt-3 text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-lg px-3 py-2">
        ⚠ La notification email n'a pas pu être envoyée pour cette demande.
      </p>
    )}
    <div className="mt-4 flex justify-end">
      <button
        onClick={() => onToggle(q)}
        data-testid="quote-toggle-traite"
        className={`inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border transition-colors ${
          q.traite
            ? "text-white/70 border-white/25 hover:text-white hover:border-white/50"
            : "text-emerald-400 border-emerald-400/30 hover:bg-emerald-400/10"
        }`}
      >
        {q.traite ? <><Undo2 size={15} /> Remettre en nouveau</> : <><Check size={15} /> Marquer comme traité</>}
      </button>
    </div>
  </div>
);

export default function Admin() {
  const [authed, setAuthed] = useState(null);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadQuotes = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API}/quote`, { headers: authHeaders() });
      setQuotes(data);
      setAuthed(true);
    } catch {
      localStorage.removeItem("nxr_admin_token");
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem("nxr_admin_token")) loadQuotes();
    else setAuthed(false);
  }, [loadQuotes]);

  const logout = () => {
    localStorage.removeItem("nxr_admin_token");
    setAuthed(false);
    setQuotes([]);
    toast.success("Déconnecté");
  };

  const toggleTraite = async (q) => {
    try {
      await axios.patch(`${API}/quote/${q.id}`, { traite: !q.traite }, { headers: authHeaders() });
      setQuotes((prev) => prev.map((x) => (x.id === q.id ? { ...x, traite: !q.traite } : x)));
      toast.success(!q.traite ? "Marquée comme traitée" : "Remise en nouveau");
    } catch {
      toast.error("Impossible de mettre à jour la demande");
    }
  };

  if (authed === null) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <Loader2 size={24} className="animate-spin text-[#2563FF]" />
      </div>
    );
  }

  if (!authed) return <LoginForm onSuccess={loadQuotes} />;

  return (
    <div className="min-h-screen bg-[#050505]">
      <header className="border-b border-white/10 sticky top-0 bg-[#050505]/90 backdrop-blur-md z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo size="text-xl" />
            <span className="hidden sm:block text-xs tracking-[0.25em] text-[#8B8895] border-l border-white/10 pl-4">ADMIN</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" data-testid="admin-back-site"
              className="inline-flex items-center gap-2 text-sm text-[#8B8895] hover:text-white px-3 py-2 rounded-full transition-colors">
              <ArrowLeft size={15} /> <span className="hidden sm:inline">Site</span>
            </Link>
            <button onClick={loadQuotes} data-testid="admin-refresh"
              className="inline-flex items-center gap-2 text-sm text-[#8B8895] hover:text-white px-3 py-2 rounded-full transition-colors">
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> <span className="hidden sm:inline">Actualiser</span>
            </button>
            <button onClick={logout} data-testid="admin-logout"
              className="inline-flex items-center gap-2 text-sm text-white bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-colors">
              <LogOut size={15} /> Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">Demandes de devis</h1>
            <p className="text-sm text-[#8B8895] mt-1" data-testid="quotes-count">
              {quotes.length} demande{quotes.length > 1 ? "s" : ""} reçue{quotes.length > 1 ? "s" : ""}
              {quotes.some((q) => !q.traite) && (
                <span className="text-[#2563FF]"> — {quotes.filter((q) => !q.traite).length} nouvelle{quotes.filter((q) => !q.traite).length > 1 ? "s" : ""}</span>
              )}
            </p>
          </div>
        </div>

        {quotes.length === 0 ? (
          <div data-testid="quotes-empty" className="text-center py-24 border border-dashed border-white/10 rounded-2xl">
            <Inbox size={32} className="mx-auto text-[#8B8895]" />
            <p className="mt-4 text-[#8B8895]">Aucune demande pour le moment.</p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="quotes-list">
            {quotes.map((q) => <QuoteCard key={q.id} q={q} onToggle={toggleTraite} />)}
          </div>
        )}
      </main>
    </div>
  );
}
