import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import footballSvg from '../assets/sports/football.svg';
import uefaSvg from '../assets/sports/uefa.svg';

/* ── Mock data ─────────────────────────────────────────── */
const mockMatches: Record<string, any> = {
    '1': { id: '1', homeTeam: 'Barcelone', awayTeam: 'Réal Madrid', time: '20:00', competition: 'Ligue Europa | Finale' },
    '2': { id: '2', homeTeam: 'PSG', awayTeam: 'Manchester City', time: '21:00', competition: 'UEFA Champions League', isLive: true },
    '3': { id: '3', homeTeam: 'Bayern Munich', awayTeam: 'Dortmund', time: '18:30', competition: 'Bundesliga | J28' },
    '4': { id: '4', homeTeam: 'Arsenal', awayTeam: 'Chelsea', time: '17:00', competition: 'Premier League | J30' },
    '5': { id: '5', homeTeam: 'Juventus', awayTeam: 'Inter Milan', time: '20:45', competition: 'Serie A | J29' },
};

/* ── Types ─────────────────────────────────────────────── */
interface AnalysisPoint { label: string; value: string; positive: boolean }

interface BettingTab {
    id: string;
    label: string;           // nom de l'onglet = l'option de paris
    percent: number;         // % de réussite global
    verdict: string;         // ex: "Très probable"
    verdictColor: string;
    points: AnalysisPoint[]; // facteurs d'analyse
}

/* ── Onglets = options de paris ─────────────────────────── */
const getBettingTabs = (home: string, away: string): BettingTab[] => [
    {
        id: 'plus15',
        label: 'Plus +1.5 dans le match',
        percent: 91,
        verdict: 'Très probable',
        verdictColor: 'text-green-600 bg-green-50',
        points: [
            { label: 'Moyenne de buts par match cette saison', value: `${home} : 2.4 buts`, positive: true },
            { label: 'Moyenne de buts encaissés', value: `${away} : 1.8 buts`, positive: true },
            { label: 'H2H — matchs avec +1.5 buts', value: '8/10 derniers matchs', positive: true },
            { label: 'Forme offensive récente', value: `${home} a marqué dans les 7 derniers matchs`, positive: true },
            { label: 'Match à fort enjeu', value: 'Finale — motivation maximale', positive: true },
        ],
    },
    {
        id: 'plus25',
        label: 'Plus +2.5 dans le match',
        percent: 78,
        verdict: 'Probable',
        verdictColor: 'text-blue-600 bg-blue-50',
        points: [
            { label: 'Moyenne de buts combinés', value: '3.1 buts/match cette saison', positive: true },
            { label: 'H2H — matchs avec +2.5 buts', value: '7/10 derniers matchs', positive: true },
            { label: 'Forme offensive ${home}', value: '2.6 buts marqués/match', positive: true },
            { label: 'Défense ${away}', value: 'Solide sur les 3 derniers matchs', positive: false },
            { label: 'Pression du résultat', value: 'Finale, risque de jeu fermé en 2ème MT', positive: false },
        ],
    },
    {
        id: 'btts',
        label: 'Les deux équipes marquent',
        percent: 73,
        verdict: 'Probable',
        verdictColor: 'text-blue-600 bg-blue-50',
        points: [
            { label: `${home} marque dans`, value: '85% de ses matchs', positive: true },
            { label: `${away} marque dans`, value: '71% de ses matchs', positive: true },
            { label: 'H2H — BTTS', value: '6/10 dernières confrontations', positive: true },
            { label: `Défense ${home}`, value: 'A encaissé dans 4 des 5 derniers matchs', positive: false },
            { label: 'Style de jeu', value: `${away} joue offensivement à l'extérieur`, positive: true },
        ],
    },
    {
        id: 'victoire_home',
        label: `Victoire ${home}`,
        percent: 62,
        verdict: 'Assez probable',
        verdictColor: 'text-blue-600 bg-blue-50',
        points: [
            { label: 'Classement actuel', value: `${home} — 1er de sa poule`, positive: true },
            { label: 'Forme à domicile', value: '5V 1N 0D sur les 6 derniers', positive: true },
            { label: `H2H vs ${away}`, value: `${home} a gagné 5/10 derniers duels`, positive: true },
            { label: 'Blessés importants', value: '2 défenseurs titulaires absents', positive: false },
            { label: 'Motivation', value: 'Finale — engagement total attendu', positive: true },
        ],
    },
    {
        id: 'double_chance_home',
        label: `${home} ou Nul`,
        percent: 83,
        verdict: 'Très probable',
        verdictColor: 'text-green-600 bg-green-50',
        points: [
            { label: `${home} invaincu sur`, value: '8 des 10 derniers matchs', positive: true },
            { label: 'Matchs nuls ${home} en phase à élim.', value: '3 sur 5', positive: true },
            { label: `${away} a perdu`, value: '3 des 5 derniers déplacements', positive: true },
            { label: 'Cote sécurisée', value: 'Double chance — faible risque', positive: true },
            { label: 'Pression sur ${away}', value: `${away} doit marquer pour s'en sortir`, positive: false },
        ],
    },
    {
        id: 'hcp_home',
        label: `${home} -0.5 (Handicap)`,
        percent: 68,
        verdict: 'Probable',
        verdictColor: 'text-blue-600 bg-blue-50',
        points: [
            { label: 'Victoires nettes de ${home}', value: '6/10 derniers matchs gagnés', positive: true },
            { label: `${home} à domicile`, value: '5V 0N 1D en championnat', positive: true },
            { label: 'H2H — victoires ${home}', value: '5/10 (50%)', positive: true },
            { label: 'Risque match aller-retour', value: 'Finale aller-retour — gestion possible', positive: false },
            { label: 'Efficacité offensive', value: '2.4 buts marqués/match', positive: true },
        ],
    },
    {
        id: 'match_nul',
        label: 'Match nul',
        percent: 21,
        verdict: 'Peu probable',
        verdictColor: 'text-orange-600 bg-orange-50',
        points: [
            { label: 'Fréquence des nuls en H2H', value: '2/10 confrontations', positive: false },
            { label: 'Nuls de ${home} cette saison', value: '4 en 18 matchs (22%)', positive: true },
            { label: 'Enjeu de la finale', value: 'Résultat décisif attendu', positive: false },
            { label: 'Style de jeu', value: `${home} joue pour gagner à domicile`, positive: false },
            { label: 'Prolongations possibles', value: 'Si nul après 90 min → prolong.', positive: true },
        ],
    },
    {
        id: 'victoire_away',
        label: `Victoire ${away}`,
        percent: 17,
        verdict: 'Peu probable',
        verdictColor: 'text-red-600 bg-red-50',
        points: [
            { label: `${away} à l'extérieur`, value: '2V 1N 3D sur les 6 derniers', positive: false },
            { label: `H2H — victoires ${away}`, value: '3/10 (30%)', positive: false },
            { label: 'Blessés ${away}', value: 'Attaquant principal incertain', positive: false },
            { label: 'Forme générale', value: '1V sur les 5 derniers matchs', positive: false },
            { label: 'Motivation', value: 'Finale — tout est possible', positive: true },
        ],
    },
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

/* ── Barre de pourcentage ───────────────────────────────── */
const PercentBar: React.FC<{ percent: number; animate?: boolean }> = ({ percent, animate = true }) => {
    const color =
        percent >= 75 ? 'bg-green-500' :
            percent >= 50 ? 'bg-blue-500' :
                percent >= 30 ? 'bg-orange-400' : 'bg-red-400';
    const textColor =
        percent >= 75 ? 'text-green-600' :
            percent >= 50 ? 'text-blue-600' :
                percent >= 30 ? 'text-orange-500' : 'text-red-500';

    return (
        <div className="flex items-center gap-3 flex-1">
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                    initial={animate ? { width: 0 } : false}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className={`h-full rounded-full ${color}`}
                />
            </div>
            <span className={`text-sm font-bold w-10 text-right ${textColor}`}>
                {percent}%
            </span>
        </div>
    );
};

/* ── Contenu d'un onglet ────────────────────────────────── */
const TabContent: React.FC<{ tab: BettingTab }> = ({ tab }) => (
    <div className="px-5 py-5 space-y-6">
        {/* Résultat global */}
        <div className="flex items-center justify-between">
            <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Option analysée</p>
                <p className="font-bold text-gray-900 text-base">{tab.label}</p>
            </div>
            <div className="text-right">
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${tab.verdictColor}`}>
                    {tab.verdict}
                </span>
            </div>
        </div>

        {/* Grande barre de % */}
        <div>
            <p className="text-xs text-gray-400 mb-2">Probabilité de réussite</p>
            <PercentBar percent={tab.percent} />
        </div>

        {/* Facteurs d'analyse */}
        <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Facteurs d'analyse
            </p>
            <div className="space-y-2.5">
                {tab.points.map((pt, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start justify-between gap-4 py-2 border-b border-gray-50 last:border-0"
                    >
                        <div className="flex items-center gap-2 min-w-0">
                            <span className={`w-2 h-2 rounded-full shrink-0 mt-0.5 ${pt.positive ? 'bg-green-400' : 'bg-red-400'}`} />
                            <span className="text-sm text-gray-600 leading-tight">{pt.label}</span>
                        </div>
                        <span className={`text-xs font-semibold shrink-0 text-right ${pt.positive ? 'text-green-600' : 'text-red-500'}`}>
                            {pt.value}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

/* ── Global Tab — toutes les options en un coup ─────────── */
const GlobalTab: React.FC<{ tabs: BettingTab[]; onSelect: (id: string) => void }> = ({ tabs, onSelect }) => (
    <div className="px-5 py-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">
            Toutes les options — classées par probabilité
        </p>
        <div className="space-y-3">
            {[...tabs].sort((a, b) => b.percent - a.percent).map((tab, i) => (
                <motion.button
                    key={tab.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => onSelect(tab.id)}
                    className="w-full flex items-center gap-4 group"
                >
                    <span className="text-xs text-gray-300 font-bold w-4 shrink-0 text-right">{i + 1}</span>
                    <span className="text-sm text-gray-700 group-hover:text-primary transition-colors w-52 shrink-0 text-left leading-tight">
                        {tab.label}
                    </span>
                    <PercentBar percent={tab.percent} />
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${tab.verdictColor}`}>
                        {tab.verdict}
                    </span>
                </motion.button>
            ))}
        </div>
    </div>
);

/* ── Page ──────────────────────────────────────────────── */
const MatchDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const match = mockMatches[id ?? ''] ?? mockMatches['1'];
    const tabs = getBettingTabs(match.homeTeam, match.awayTeam);
    const [activeId, setActiveId] = useState('global');
    const activeTab = tabs.find(t => t.id === activeId) ?? tabs[0];

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded border border-gray-100 shadow-sm overflow-hidden"
        >
            {/* En-tête match */}
            <div className="px-5 pt-4 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                    <CompetitionIcon competition={match.competition} />
                    <span className="text-xs text-gray-400">{match.competition}</span>
                    {match.isLive && (
                        <span className="flex items-center gap-1 text-[10px] text-red-500 font-semibold">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                            LIVE
                        </span>
                    )}
                </div>
                <div className="flex items-center justify-center gap-4">
                    <span className="font-bold text-base text-gray-900">{match.homeTeam}</span>
                    <span className="text-sm text-gray-500 font-medium tabular-nums">{match.time}</span>
                    <span className="font-bold text-base text-gray-900">{match.awayTeam}</span>
                </div>
            </div>

            {/* Onglets = options de paris */}
            <div className="border-b border-gray-100 overflow-x-auto">
                <div className="flex">
                    {/* Onglet Global en premier */}
                    <button
                        onClick={() => setActiveId('global')}
                        className={`relative shrink-0 px-4 py-3 text-sm font-medium transition-colors
                                    ${activeId === 'global' ? 'text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        <span className="whitespace-nowrap">Global</span>
                        {activeId === 'global' && (
                            <motion.div
                                layoutId="tab-indicator"
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                            />
                        )}
                    </button>

                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveId(tab.id)}
                            className={`relative shrink-0 px-4 py-3 text-sm font-medium transition-colors
                                        ${activeId === tab.id ? 'text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <span className="whitespace-nowrap">{tab.label}</span>
                            {/* % petit badge sur l'onglet */}
                            <span className={`ml-1.5 text-[10px] font-bold ${tab.percent >= 75 ? 'text-green-500' :
                                tab.percent >= 50 ? 'text-blue-500' :
                                    tab.percent >= 30 ? 'text-orange-400' : 'text-red-400'
                                }`}>
                                {tab.percent}%
                            </span>
                            {activeId === tab.id && (
                                <motion.div
                                    layoutId="tab-indicator"
                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Contenu de l'option sélectionnée */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeId}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                >
                    {activeId === 'global'
                        ? <GlobalTab tabs={tabs} onSelect={setActiveId} />
                        : <TabContent tab={activeTab} />
                    }
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
};

export default MatchDetail;