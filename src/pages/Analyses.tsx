import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SportsMenu from '../components/sports/SportsMenu';
import TopChampionships from '../components/sports/TopChampionships';
import SearchBar from '../components/sports/SearchBar';
import footballSvg from '../assets/sports/football.svg';
import uefaSvg from '../assets/sports/uefa.svg';

interface FutureMatch {
    id: string;
    homeTeam: string;
    awayTeam: string;
    time: string;
    date: string;
    competition: string;
}

const futureMatches: FutureMatch[] = [
    { id: '10', homeTeam: 'Barcelone', awayTeam: 'Réal Madrid', time: '20:00', date: '2026-03-19', competition: 'Ligue Europa | Finale' },
    { id: '11', homeTeam: 'PSG', awayTeam: 'Manchester City', time: '21:00', date: '2026-03-19', competition: 'UEFA Champions League' },
    { id: '12', homeTeam: 'Bayern Munich', awayTeam: 'Dortmund', time: '18:30', date: '2026-03-20', competition: 'Bundesliga | J28' },
    { id: '13', homeTeam: 'Arsenal', awayTeam: 'Chelsea', time: '17:00', date: '2026-03-20', competition: 'Premier League | J30' },
    { id: '14', homeTeam: 'Juventus', awayTeam: 'Inter Milan', time: '20:45', date: '2026-03-22', competition: 'Serie A | J29' },
    { id: '15', homeTeam: 'Atletico', awayTeam: 'Séville', time: '19:00', date: '2026-03-22', competition: 'LaLiga | J30' },
    { id: '16', homeTeam: 'Lyon', awayTeam: 'Monaco', time: '21:00', date: '2026-03-25', competition: "Ligue 1 McDonald's® | J28" },
];

const DAYS = ['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'];
const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const getFirstDay = (y: number, m: number) => new Date(y, m, 1).getDay();

const CompetitionIcon: React.FC<{ competition: string }> = ({ competition }) => {
    const isUefa = /uefa|ligue europa|champions/i.test(competition);
    return (
        <div className="relative shrink-0 w-8 h-6">
            <img src={footballSvg} alt="football"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 object-contain" />
            {isUefa && (
                <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center
                                 bg-white rounded-full ring-1 ring-white w-4 h-4">
                    <img src={uefaSvg} alt="UEFA" className="w-4 h-4 object-contain rounded-full" />
                </span>
            )}
        </div>
    );
};

/* ── Calendrier ─────────────────────────────────────────── */
const Calendar: React.FC<{ selectedDate: string; onSelect: (d: string) => void; matchDates: Set<string> }> = ({
    selectedDate, onSelect, matchDates
}) => {
    const today = new Date();
    const [year, setYear] = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth());

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDay(year, month);
    const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

    const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
    const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };

    const toKey = (d: number) => `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 h-full">
            <div className="flex items-center justify-between mb-4">
                <button onClick={prev} className="p-1 hover:bg-gray-100 rounded transition-colors">
                    <ChevronLeft size={16} className="text-gray-500" />
                </button>
                <span className="text-sm font-semibold text-gray-800">{MONTHS[month]} {year}</span>
                <button onClick={next} className="p-1 hover:bg-gray-100 rounded transition-colors">
                    <ChevronRight size={16} className="text-gray-500" />
                </button>
            </div>
            <div className="grid grid-cols-7 mb-1">
                {DAYS.map(d => <div key={d} className="text-center text-[10px] font-semibold text-gray-400 py-1">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
                {cells.map((day, i) => {
                    if (!day) return <div key={i} />;
                    const key = toKey(day);
                    const isToday = key === todayKey;
                    const isActive = key === selectedDate;
                    const hasMatch = matchDates.has(key);
                    return (
                        <button key={i} onClick={() => onSelect(isActive ? '' : key)}
                            className={`relative mx-auto w-8 h-8 flex items-center justify-center
                                        text-sm rounded-full transition-colors font-medium
                                        ${isActive ? 'bg-primary text-white' :
                                    isToday ? 'bg-red-500 text-white' :
                                        'hover:bg-gray-100 text-gray-700'}`}
                        >
                            {day}
                            {hasMatch && !isActive && (
                                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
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

/* ── PromoBanner
     - Mobile  : bandeau horizontal compact (flex-row, py-4)
     - Desktop : bloc vertical centré, même hauteur que le calendrier (h-full)
─────────────────────────────────────────────────────────── */
const PromoBanner = () => (
    <>
        {/* Mobile — bandeau horizontal */}
        <div className="relative flex sm:hidden items-center gap-4 rounded-xl px-5 py-4 overflow-hidden"
            style={{ backgroundColor: '#00BCD4' }}>
            <GridIcon size={24} opacity={0.8} />
            <p className="text-white font-bold text-sm leading-snug">
                Pronostiquer vos matchs à venir dans cette section !
            </p>
            <div className="absolute right-3 bottom-2 pointer-events-none">
                <GridIcon size={16} opacity={0.3} />
            </div>
        </div>

        {/* Desktop — bloc vertical pleine hauteur */}
        <div className="relative hidden sm:flex h-full items-center justify-center rounded-xl px-6 overflow-hidden"
            style={{ backgroundColor: '#00BCD4' }}>
            <div className="absolute left-5 top-5"><GridIcon size={32} opacity={0.9} /></div>
            <p className="text-white font-bold text-center text-base leading-relaxed px-8">
                Pronostiquer vos matchs à venir<br />dans cette section !
            </p>
            <div className="absolute right-5 bottom-4"><GridIcon size={20} opacity={0.5} /></div>
        </div>
    </>
);

/* ── MatchCard responsive ───────────────────────────────── */
const MatchCard: React.FC<{ match: FutureMatch; index: number }> = ({ match, index }) => {
    const navigate = useNavigate();
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="bg-white rounded border border-gray-100
                       px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 sm:h-24"
        >
            {/* Compétition */}
            <div className="flex items-center gap-1.5 sm:self-start sm:pt-1 sm:min-w-[160px]">
                <CompetitionIcon competition={match.competition} />
                <span className="text-xs text-gray-400 whitespace-nowrap">{match.competition}</span>
            </div>

            {/* Équipes + heure */}
            <div className="flex-1 flex items-center justify-center gap-2 sm:gap-3">
                <span className="font-semibold text-sm text-gray-900 truncate">{match.homeTeam}</span>
                <span className="text-sm text-gray-500 font-medium tabular-nums shrink-0">{match.time}</span>
                <span className="font-semibold text-sm text-gray-900 truncate">{match.awayTeam}</span>
            </div>

            {/* Bouton */}
            <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate(`/match/${match.id}`)}
                className="shrink-0 bg-secondary hover:bg-primary transition-colors cursor-pointer
                           text-white text-xs font-semibold rounded px-4 py-2.5
                           whitespace-nowrap w-full sm:w-auto text-center"
            >
                Pronostiquez ce match
            </motion.button>
        </motion.div>
    );
};

/* ── Page ───────────────────────────────────────────────── */
const Analyses = () => {
    const [selectedDate, setSelectedDate] = useState('');
    const matchDates = new Set(futureMatches.map(m => m.date));
    const filtered = selectedDate ? futureMatches.filter(m => m.date === selectedDate) : futureMatches;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
            {/* Aside gauche */}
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

            {/* Colonne centrale */}
            <main className="lg:col-span-6 space-y-4">

                {/* Mobile  : calendrier pleine largeur, puis bannière en dessous
                    Desktop : grille 2 colonnes côte à côte même hauteur          */}
                <div className="flex flex-col sm:grid sm:grid-cols-2 sm:items-stretch gap-4">
                    <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }}>
                        <Calendar selectedDate={selectedDate} onSelect={setSelectedDate} matchDates={matchDates} />
                    </motion.div>
                    <motion.div className="sm:h-full" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                        <PromoBanner />
                    </motion.div>
                </div>

                {/* Liste matchs */}
                <div className="space-y-3">
                    {filtered.length === 0 ? (
                        <div className="bg-white rounded border border-gray-100 flex items-center justify-center py-12">
                            <p className="text-gray-400 text-sm">Aucun match à cette date</p>
                        </div>
                    ) : (
                        filtered.map((match, i) => <MatchCard key={match.id} match={match} index={i} />)
                    )}
                </div>
            </main>

            <aside className="lg:col-span-3" />
        </motion.div>
    );
};

export default Analyses;