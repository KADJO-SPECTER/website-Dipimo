import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Camera, X, ChevronDown } from 'lucide-react';

const CHAMPIONSHIPS = [
    'UEFA Champions League', 'UEFA Europa League', 'UEFA Conference League',
    'Angl. Premier League', 'Espagne LaLiga', 'Allemagne Bundesliga',
    "Ligue 1 McDonald's®", 'Italie Serie A', 'Portugal Primeira Liga',
    'Pays-Bas Eredivisie', 'Belgique Pro League', 'Turquie Süper Lig',
    'Russie Premier League', 'Grèce Super League', 'Écosse Premiership',
    'Brésil Série A', 'Argentine Primera División', 'Mexique Liga MX',
    'États-Unis MLS', 'Colombie Primera A', 'Chili Primera División',
    'Chine Super League', 'Japon J1 League', 'Corée du Sud K League',
    'Arabie Saoudite Pro League', 'Émirats Arabes LPE', 'Maroc Botola Pro',
    'Égypte Premier League', 'Afrique du Sud PSL', "Côte d'Ivoire MTN Ligue 1",
    'Sénégal Ligue Pro 1', 'Cameroun Elite One', 'Algérie Ligue Pro 1',
    'Tunisie Ligue 1', 'Nigeria NPFL', 'Ghana Premier League',
];

type Priority = 'primary' | 'secondary' | 'tertiary';
const PRIORITIES: Priority[] = ['primary', 'secondary', 'tertiary'];
const PRIORITY_META: Record<Priority, { label: string; emoji: string; color: string; border: string; text: string }> = {
    primary: { label: 'Primaire', emoji: '🥇', color: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-700' },
    secondary: { label: 'Secondaire', emoji: '🥈', color: 'bg-gray-50', border: 'border-gray-300', text: 'text-gray-600' },
    tertiary: { label: 'Tertiaire', emoji: '🥉', color: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600' },
};

/* ── GridIcon ───────────────────────────────────────────── */
const GridIcon = ({ size = 28, opacity = 1 }: { size?: number; opacity?: number }) => (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ opacity }}>
        <line x1="9" y1="2" x2="9" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="19" y1="2" x2="19" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="2" y1="9" x2="26" y2="9" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="2" y1="19" x2="26" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

/* ── ChampionshipSelector ───────────────────────────────── */
const ChampionshipSelector: React.FC<{
    priority: Priority; value: string;
    onChange: (v: string) => void; excluded: string[];
}> = ({ priority, value, onChange, excluded }) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const meta = PRIORITY_META[priority];
    const available = CHAMPIONSHIPS.filter(c => !excluded.includes(c) || c === value);
    const filtered = available.filter(c => c.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen(o => !o)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border
                            text-sm transition-all ${value
                        ? `${meta.color} ${meta.border} ${meta.text} font-medium`
                        : 'bg-gray-50 border-gray-200 text-gray-400'}`}
            >
                <div className="flex items-center gap-2 min-w-0">
                    <span className="shrink-0">{meta.emoji}</span>
                    <span className="truncate">{value || `${meta.label}...`}</span>
                </div>
                <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="shrink-0">
                    <ChevronDown size={14} />
                </motion.span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -4, scaleY: 0.96 }}
                        animate={{ opacity: 1, y: 0, scaleY: 1 }}
                        exit={{ opacity: 0, y: -4, scaleY: 0.96 }}
                        transition={{ duration: 0.14 }}
                        className="absolute z-50 top-full mt-1 w-full bg-white border border-gray-200
                                   rounded-xl shadow-lg overflow-hidden origin-top"
                    >
                        <div className="p-2 border-b border-gray-100">
                            <input autoFocus type="text" value={search} onChange={e => setSearch(e.target.value)}
                                placeholder="Rechercher..." className="w-full text-xs px-3 py-1.5 rounded-lg
                                bg-gray-50 outline-none border border-gray-200 focus:border-cyan-400 transition-all" />
                        </div>
                        <ul className="max-h-44 overflow-y-auto">
                            {filtered.length === 0 && (
                                <li className="px-4 py-3 text-xs text-gray-400 text-center">Aucun résultat</li>
                            )}
                            {filtered.map(champ => (
                                <li key={champ}>
                                    <button type="button"
                                        onClick={() => { onChange(champ); setOpen(false); setSearch(''); }}
                                        className={`w-full text-left px-4 py-2 text-xs transition-colors
                                                    hover:bg-cyan-50 hover:text-cyan-700
                                                    ${value === champ ? 'bg-cyan-50 text-cyan-700 font-semibold' : 'text-gray-700'}`}
                                    >
                                        {champ}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

/* ── Page ───────────────────────────────────────────────── */
const Register: React.FC = () => {
    const navigate = useNavigate();
    const fileRef = useRef<HTMLInputElement>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [photo, setPhoto] = useState<string | null>(null);
    const [form, setForm] = useState({ nomComplet: '', telephone: '', email: '' });
    const [champs, setChamps] = useState<Record<Priority, string>>({ primary: '', secondary: '', tertiary: '' });

    const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm(f => ({ ...f, [k]: e.target.value }));

    const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setPhoto(reader.result as string);
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!form.nomComplet || !form.telephone || !form.email) { setError('Veuillez remplir tous les champs.'); return; }
        if (!champs.primary || !champs.secondary || !champs.tertiary) { setError('Sélectionnez vos 3 championnats.'); return; }
        setLoading(true);
        setTimeout(() => { setLoading(false); navigate('/login'); }, 1400);
    };

    const excluded = Object.values(champs).filter(Boolean);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }} className="w-full max-w-3xl">

                <div className="bg-white rounded-2xl shadow-md overflow-hidden">

                    {/* ── Header cyan ── */}
                    <div className="relative px-8 py-6 flex items-center gap-5 overflow-hidden"
                        style={{ backgroundColor: '#00BCD4' }}>
                        <GridIcon size={36} opacity={0.18} />
                        <div className="absolute right-6 bottom-2"><GridIcon size={22} opacity={0.1} /></div>

                        {/* Avatar */}
                        <button type="button" onClick={() => fileRef.current?.click()}
                            className="relative w-16 h-16 rounded-full bg-white/20 ring-2 ring-white/50
                                       flex items-center justify-center overflow-hidden shrink-0
                                       hover:bg-white/30 transition-colors group">
                            {photo
                                ? <img src={photo} alt="avatar" className="w-full h-full object-cover" />
                                : <Camera size={22} className="text-white group-hover:scale-110 transition-transform" />}
                            {photo && (
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100
                                                transition-opacity flex items-center justify-center">
                                    <Camera size={18} className="text-white" />
                                </div>
                            )}
                        </button>
                        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />

                        <div>
                            <h1 className="text-white font-bold text-xl leading-tight">Créer un compte</h1>
                            <p className="text-white/75 text-xs mt-0.5">Cliquez sur l'avatar pour ajouter une photo</p>
                        </div>
                    </div>

                    {/* ── Erreur ── */}
                    <AnimatePresence>
                        {error && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mx-8 mt-4 bg-red-50 border border-red-200 text-red-600 text-xs
                                           rounded-lg px-4 py-2.5 flex items-center gap-2">
                                <X size={13} className="shrink-0" />{error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* ── 2 colonnes ── */}
                    <form onSubmit={handleSubmit} className="p-8">
                        <div className="grid grid-cols-2 gap-8">

                            {/* ── Colonne gauche : infos perso ── */}
                            <div className="space-y-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest pb-1
                                               border-b border-gray-100">
                                    Informations personnelles
                                </p>

                                {[
                                    { key: 'nomComplet', label: 'Nom complet', placeholder: 'Jean Dupont', type: 'text' },
                                    { key: 'telephone', label: 'Téléphone', placeholder: '+225 07 00 00 00', type: 'tel' },
                                    { key: 'email', label: 'Adresse email', placeholder: 'jean@example.com', type: 'email' },
                                ].map(field => (
                                    <div key={field.key} className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                            {field.label}
                                        </label>
                                        <input type={field.type}
                                            value={form[field.key as keyof typeof form]}
                                            onChange={set(field.key as keyof typeof form)}
                                            placeholder={field.placeholder}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5
                                                       text-sm text-gray-800 outline-none
                                                       focus:border-cyan-400 focus:bg-white transition-all"/>
                                    </div>
                                ))}
                            </div>

                            {/* ── Colonne droite : championnats ── */}
                            <div className="space-y-4">
                                <div className="pb-1 border-b border-gray-100">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                                        Championnats préférés
                                    </p>
                                    <p className="text-[10px] text-gray-400 mt-0.5">
                                        Choisissez 3 championnats par priorité
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    {PRIORITIES.map(p => (
                                        <ChampionshipSelector key={p} priority={p}
                                            value={champs[p]}
                                            onChange={v => setChamps(c => ({ ...c, [p]: v }))}
                                            excluded={excluded.filter(e => e !== champs[p])}
                                        />
                                    ))}
                                </div>

                                {/* Récap */}
                                <AnimatePresence>
                                    {Object.values(champs).some(Boolean) && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                            className="bg-gray-50 rounded-xl p-3 space-y-1.5 border border-gray-100">
                                            {PRIORITIES.map(p => champs[p] && (
                                                <div key={p} className="flex items-center gap-2 text-xs">
                                                    <span className={`shrink-0 px-2 py-0.5 rounded-full border font-semibold
                                                                       ${PRIORITY_META[p].color} ${PRIORITY_META[p].border} ${PRIORITY_META[p].text}`}>
                                                        {PRIORITY_META[p].emoji} {PRIORITY_META[p].label}
                                                    </span>
                                                    <span className="text-gray-600 truncate">{champs[p]}</span>
                                                </div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* ── Bouton + lien ── */}
                        <div className="mt-8 space-y-3">
                            <motion.button whileTap={{ scale: 0.97 }} type="submit" disabled={loading}
                                className="w-full py-3 rounded-lg text-white font-semibold text-sm
                                           transition-all disabled:opacity-60"
                                style={{ backgroundColor: '#00BCD4' }}>
                                {loading ? 'Création du compte...' : "S'inscrire"}
                            </motion.button>
                            <p className="text-center text-xs text-gray-400">
                                Déjà un compte ?{' '}
                                <Link to="/login" className="text-cyan-500 font-semibold hover:underline">
                                    Se connecter
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;