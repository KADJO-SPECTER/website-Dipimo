import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TabSwitch, type Tab } from '../../components/layouts/Tabswitch';
import PromoBanner from './Promobanner';
import MatchList from '../../components/matches/MatchList';
import CouponForm from './Couponform';
import PredictionList from '../../components/matches/Predictionlist';

/* ── Mock data ─────────────────────────────────────────── */
const mockMatches = [
    {
        id: '1',
        homeTeam: 'Barcelone',
        awayTeam: 'Réal Madrid',
        time: '20:00',
        competition: 'Ligue Europa | Finale',
        date: '13/03/2026',
        isLive: false,
    },
    {
        id: '2',
        homeTeam: 'PSG',
        awayTeam: 'Manchester City',
        time: '21:00',
        competition: 'UEFA Champions League',
        date: '13/03/2026',
        isLive: true,
    },
    {
        id: '3',
        homeTeam: 'Bayern Munich',
        awayTeam: 'Dortmund',
        time: '18:30',
        competition: 'Bundesliga | J28',
        date: '14/03/2026',
        isLive: false,
    },
    {
        id: '4',
        homeTeam: 'Arsenal',
        awayTeam: 'Chelsea',
        time: '17:00',
        competition: 'Premier League | J30',
        date: '15/03/2026',
        isLive: false,
    },
    {
        id: '5',
        homeTeam: 'Juventus',
        awayTeam: 'Inter Milan',
        time: '20:45',
        competition: 'Serie A | J29',
        date: '15/03/2026',
        isLive: false,
    },
];

const mockPredictions = [
    {
        id: '1',
        homeTeam: 'Barcelone',
        awayTeam: 'Réal Madrid',
        time: '20:00',
        competition: 'Ligue Europa | Finale',
        chance: 95,
        tip: 'Plus + 1.5 dans le match',
        isLive: false,
    },
    {
        id: '2',
        homeTeam: 'PSG',
        awayTeam: 'Manchester City',
        time: '21:00',
        competition: 'UEFA Champions League',
        chance: 78,
        tip: 'Les deux équipes marquent',
        isLive: true,
    },
    {
        id: '3',
        homeTeam: 'Bayern Munich',
        awayTeam: 'Dortmund',
        time: '18:30',
        competition: 'Bundesliga | J28',
        chance: 82,
        tip: 'Victoire Bayern Munich',
        isLive: false,
    },
    {
        id: '4',
        homeTeam: 'Arsenal',
        awayTeam: 'Chelsea',
        time: '17:00',
        competition: 'Premier League | J30',
        chance: 61,
        tip: 'Match nul ou Arsenal',
        isLive: false,
    },
];

/* ── Component ─────────────────────────────────────────── */
interface MainColumnProps {
    matches?: any[];
    predictions?: any[];
}

const MainColumn: React.FC<MainColumnProps> = ({
    matches = mockMatches,
    predictions = mockPredictions,
}) => {
    const [activeTab, setActiveTab] = useState<Tab>('pronostics');

    return (
        <main className="lg:col-span-6 space-y-6">
            {/* Bannière */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <PromoBanner />
            </motion.div>

            {/* Switch */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
            >
                <TabSwitch onChange={setActiveTab} />
            </motion.div>

            {/* Contenu selon onglet actif */}
            <AnimatePresence mode="wait">
                {activeTab === 'pronostics' ? (
                    <motion.div
                        key="pronostics"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ delay: 0.3, duration: 0.2 }}
                        className="space-y-6"
                    >
                        <CouponForm />
                        <MatchList matches={matches} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="prediction"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <PredictionList predictions={predictions} />
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
};

export default MainColumn;