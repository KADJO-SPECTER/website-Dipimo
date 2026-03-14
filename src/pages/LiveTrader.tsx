import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SportsMenu from '../components/sports/SportsMenu';
import TopChampionships from '../components/sports/TopChampionships';
import SearchBar from '../components/sports/SearchBar';
import footballSvg from '../assets/sports/football.svg';
import uefaSvg from '../assets/sports/uefa.svg';

/* ── Types ─────────────────────────────────────────────── */
interface LiveMatch {
    id: string;
    homeTeam: string;
    awayTeam: string;
    homeScore: number;
    awayScore: number;
    minute: number;
    competition: string;
}

/* ── Mock live matches ──────────────────────────────────── */
const liveMatches: LiveMatch[] = [
    { id: '1', homeTeam: 'Barcelone', awayTeam: 'Réal Madrid', homeScore: 2, awayScore: 0, minute: 67, competition: 'Ligue Europa | Finale' },
    { id: '2', homeTeam: 'PSG', awayTeam: 'Manchester City', homeScore: 1, awayScore: 1, minute: 43, competition: 'UEFA Champions League' },
    { id: '3', homeTeam: 'Bayern Munich', awayTeam: 'Dortmund', homeScore: 3, awayScore: 2, minute: 82, competition: 'Bundesliga | J28' },
    { id: '4', homeTeam: 'Arsenal', awayTeam: 'Chelsea', homeScore: 0, awayScore: 0, minute: 15, competition: 'Premier League | J30' },
];

/* ── Icône compétition ─────────────────────────────────── */
const CompetitionIcon: React.FC<{ competition: string }> = ({ competition }) => {
    const isUefa = /uefa|ligue europa|champions/i.test(competition);
    return (
        <div className="relative shrink-0 w-8 h-6">
            <img src={footballSvg} alt="football"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 object-contain" />
            {isUefa && (
                <span className="absolute left-3 top-1/2 -translate-y-1/2
                                 flex items-center justify-center
                                 bg-white rounded-full ring-1 ring-white w-4 h-4">
                    <img src={uefaSvg} alt="UEFA" className="w-4 h-4 object-contain rounded-full" />
                </span>
            )}
        </div>
    );
};

/* ── Carte match live ───────────────────────────────────── */
const LiveMatchCard: React.FC<{ match: LiveMatch; index: number }> = ({ match, index }) => {
    const [open, setOpen] = useState(index === 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="bg-white rounded border border-gray-100 overflow-hidden"
        >
            {/* En-tête cliquable */}
            <button
                onClick={() => setOpen(o => !o)}
                className="w-full px-5 pt-4 pb-3 flex flex-col gap-2 hover:bg-gray-50 transition-colors"
            >
                {/* Compétition + LIVE + minute */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <CompetitionIcon competition={match.competition} />
                        <span className="text-xs text-gray-400">{match.competition}</span>
                        <span className="flex items-center gap-1 text-[10px] text-red-500 font-semibold">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                            LIVE
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-red-500 tabular-nums">{match.minute}'</span>
                        <motion.span
                            animate={{ rotate: open ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-gray-400"
                        >
                            <ChevronDown size={16} />
                        </motion.span>
                    </div>
                </div>

                {/* Score */}
                <div className="flex items-center justify-center gap-5">
                    <span className="font-bold text-base text-gray-900">{match.homeTeam}</span>
                    <span className="font-bold text-xl text-gray-900 tabular-nums tracking-widest">
                        {match.homeScore}:{match.awayScore}
                    </span>
                    <span className="font-bold text-base text-gray-900">{match.awayTeam}</span>
                </div>
            </button>

            {/* Contenu déplié */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-gray-100"
                    >
                        <div className="min-h-40 flex items-center justify-center py-16 text-gray-400 text-sm font-medium">
                            Analyse...
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

/* ── Page ──────────────────────────────────────────────── */
function LiveTrader() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
            {/* ── Aside gauche ── */}
            <aside className="lg:col-span-3 space-y-6">
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                    <SearchBar />
                </motion.div>
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                    <TopChampionships />
                </motion.div>
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
                    <SportsMenu />
                </motion.div>
            </aside>

            {/* ── Colonne centrale — matchs live ── */}
            <main className="lg:col-span-6 space-y-3">
                {liveMatches.length === 0 ? (
                    <div className="bg-white rounded border border-gray-100 flex items-center justify-center py-20">
                        <p className="text-gray-400 text-sm">Aucun match en direct pour le moment</p>
                    </div>
                ) : (
                    liveMatches.map((match, i) => (
                        <LiveMatchCard key={match.id} match={match} index={i} />
                    ))
                )}
            </main>
        </motion.div>
    );
}

export default LiveTrader;