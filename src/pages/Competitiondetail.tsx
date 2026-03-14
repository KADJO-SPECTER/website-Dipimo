import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import MatchList from '../components/matches/MatchList';
import footballSvg from '../assets/sports/football.svg';
import uefaSvg from '../assets/sports/uefa.svg';
import ReactCountryFlag from 'react-country-flag';

/* ── Génère des matchs mock à partir du nom de la ligue ─── */
const generateMatches = (leagueName: string, slug: string) => {
    const teams: Record<string, [string, string][]> = {
        default: [
            ['Équipe A', 'Équipe B'],
            ['Équipe C', 'Équipe D'],
            ['Équipe E', 'Équipe F'],
        ],
        'premier-league': [['Arsenal', 'Chelsea'], ['Liverpool', 'Man United'], ['Tottenham', 'Everton']],
        'laliga': [['Atletico', 'Séville'], ['Villarreal', 'Valencia'], ['Betis', 'Osasuna']],
        'bundesliga': [['Bayern Munich', 'Dortmund'], ['Leverkusen', 'Leipzig'], ['Frankfurt', 'Stuttgart']],
        'ligue1': [['Lyon', 'Monaco'], ['Marseille', 'Lens'], ['Rennes', 'Lille']],
        'serie-a': [['Juventus', 'Inter Milan'], ['AC Milan', 'Napoli'], ['Roma', 'Lazio']],
        'top-football-europeen': [['Barcelone', 'Réal Madrid'], ['PSG', 'Manchester City']],
    };

    const key = Object.keys(teams).find(k => slug?.includes(k)) ?? 'default';
    const pairs = teams[key];

    return pairs.map(([home, away], i) => ({
        id: `${slug}-${i}`,
        homeTeam: home,
        awayTeam: away,
        time: ['20:00', '21:00', '18:30', '17:00', '19:45'][i % 5],
        competition: leagueName,
        isLive: i === 0,
    }));
};


/* ── Tous les matchs toutes compétitions ───────────────── */
const ALL_MATCHES = [
    { id: 'a1', homeTeam: 'Barcelone', awayTeam: 'Réal Madrid', time: '20:00', competition: 'Ligue Europa | Finale', isLive: true },
    { id: 'a2', homeTeam: 'PSG', awayTeam: 'Manchester City', time: '21:00', competition: 'UEFA Champions League', },
    { id: 'a3', homeTeam: 'Bayern Munich', awayTeam: 'Dortmund', time: '18:30', competition: 'Bundesliga | J28', },
    { id: 'a4', homeTeam: 'Arsenal', awayTeam: 'Chelsea', time: '17:00', competition: 'Premier League | J30', },
    { id: 'a5', homeTeam: 'Juventus', awayTeam: 'Inter Milan', time: '20:45', competition: 'Serie A | J29', },
    { id: 'a6', homeTeam: 'Atletico', awayTeam: 'Séville', time: '19:00', competition: 'LaLiga | J30', },
    { id: 'a7', homeTeam: 'Lyon', awayTeam: 'Monaco', time: '21:00', competition: "Ligue 1 | J28", },
    { id: 'a8', homeTeam: 'AC Milan', awayTeam: 'Napoli', time: '18:00', competition: 'Serie A | J29', },
    { id: 'a9', homeTeam: 'Liverpool', awayTeam: 'Man United', time: '14:00', competition: 'Premier League | J30', },
    { id: 'a10', homeTeam: 'Ajax', awayTeam: 'PSV', time: '20:00', competition: 'Eredivisie | J28', },
    { id: 'a11', homeTeam: 'Benfica', awayTeam: 'Porto', time: '21:15', competition: 'Primeira Liga | J29', },
    { id: 'a12', homeTeam: 'Celtic', awayTeam: 'Rangers', time: '12:30', competition: 'Scottish Premiership', },
    { id: 'a13', homeTeam: 'Galatasaray', awayTeam: 'Fenerbahce', time: '19:00', competition: 'Süper Lig | J28', },
    { id: 'a14', homeTeam: 'Flamengo', awayTeam: 'Palmeiras', time: '22:00', competition: 'Brasileirão | J15', },
    { id: 'a15', homeTeam: 'Boca Juniors', awayTeam: 'River Plate', time: '21:30', competition: 'Primera División | J20', isLive: true },
];

/* ── Infos compétition à partir du slug ou de la location ── */
const getCompetitionInfo = (params: Record<string, string | undefined>, pathname: string) => {
    // Route /competition/:slug (TopChampionships)
    if (params.slug) {
        const meta: Record<string, { name: string; icon?: React.ReactNode; countryCode?: string }> = {
            'top-football-europeen': { name: 'Top Football Européen', icon: <img src={uefaSvg} alt="UEFA" className="w-8 h-8 rounded-full" /> },
            'laliga': { name: 'Espagne LaLiga', countryCode: 'ES' },
            'premier-league': { name: 'Angl. Premier League', countryCode: 'GB-ENG' },
            'bundesliga': { name: 'Allemagne Bundesliga', countryCode: 'DE' },
            'ligue-1': { name: "Ligue 1 McDonald's®", countryCode: 'FR' },
            'serie-a': { name: 'Italie Serie A', countryCode: 'IT' },
        };
        const m = meta[params.slug];
        return {
            name: m?.name ?? params.slug,
            slug: params.slug,
            icon: m?.countryCode
                ? <ReactCountryFlag countryCode={m.countryCode} svg style={{ width: 32, height: 32, borderRadius: '50%' }} />
                : m?.icon ?? null,
        };
    }

    // Route toute-offre
    if (pathname.includes('toute-offre')) {
        return { name: "Toute l'offre Football", slug: 'toute-offre', icon: null };
    }

    // Route /football/:country/:league (SportsMenu)
    if (params.country && params.league) {
        // Formate un nom lisible depuis le slug
        const toLabel = (s: string) =>
            s.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        return {
            name: toLabel(params.league),
            slug: params.league,
            icon: <ReactCountryFlag countryCode={params.country.toUpperCase()} svg
                style={{ width: 32, height: 32, borderRadius: '50%' }}
                onError={undefined}
            />,
        };
    }

    return { name: 'Compétition', slug: '', icon: null };
};

/* ── Page ───────────────────────────────────────────────── */
const CompetitionDetail: React.FC = () => {
    const params = useParams<{ slug?: string; country?: string; league?: string }>();
    const location = useLocation();
    const info = getCompetitionInfo(params, location.pathname);
    const isTouteOffre = info.slug === 'toute-offre';
    const matches = isTouteOffre ? ALL_MATCHES : generateMatches(info.name, info.slug);

    return (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">

            {/* En-tête */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4 flex items-center gap-4">
                <div className="relative shrink-0 w-12 h-10 flex items-center">
                    <img src={footballSvg} alt="football"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 object-contain" />
                    <span className="absolute left-5 top-1/2 -translate-y-1/2
                                     flex items-center justify-center
                                     bg-white rounded-full ring-2 ring-white w-6 h-6 overflow-hidden">
                        {info.icon}
                    </span>
                </div>
                <div>
                    <h2 className="font-bold text-gray-900 text-base">{info.name}</h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                        {matches.length} match{matches.length > 1 ? 's' : ''} disponible{matches.length > 1 ? 's' : ''}
                    </p>
                </div>
            </div>

            {/* Matchs */}
            {matches.length === 0
                ? <div className="bg-white rounded-xl border border-gray-100 flex items-center justify-center py-16">
                    <p className="text-gray-400 text-sm">Aucun match disponible</p>
                </div>
                : <MatchList matches={matches} />
            }
        </motion.div>
    );
};

export default CompetitionDetail;