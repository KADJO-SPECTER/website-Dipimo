import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import SportsMenu from '../components/sports/SportsMenu';
import TopChampionships from '../components/sports/TopChampionships';
import SearchBar from '../components/sports/SearchBar';
import MainColumn from '../sections/home/Maincolumn';
import MatchDetail from './Matchdetail';
import CompetitionDetail from './Competitiondetail';

const Home: React.FC = () => {
    const matches = [
        { id: '1', homeTeam: 'Barcelone', awayTeam: 'Réal Madrid', time: '20:00', competition: 'Ligue Europa | Finale' },
        { id: '2', homeTeam: 'PSG', awayTeam: 'Manchester City', time: '21:00', competition: 'UEFA Champions League', isLive: true },
        { id: '3', homeTeam: 'Bayern Munich', awayTeam: 'Dortmund', time: '18:30', competition: 'Bundesliga | J28' },
        { id: '4', homeTeam: 'Arsenal', awayTeam: 'Chelsea', time: '17:00', competition: 'Premier League | J30' },
        { id: '5', homeTeam: 'Juventus', awayTeam: 'Inter Milan', time: '20:45', competition: 'Serie A | J29' },
    ];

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

            {/* ── Colonne centrale — Home ou Detail ── */}
            <div className="lg:col-span-6">
                <Routes>
                    <Route index element={<MainColumn matches={matches} />} />
                    <Route path="match/:id" element={<MatchDetail />} />
                    <Route path="competition/:slug" element={<CompetitionDetail />} />
                    <Route path="football/:country/:league" element={<CompetitionDetail />} />
                    <Route path=":sport/toute-offre" element={<CompetitionDetail />} />
                </Routes>
            </div>
        </motion.div>
    );
};

export default Home;