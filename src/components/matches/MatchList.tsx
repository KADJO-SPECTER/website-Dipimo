import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import footballSvg from '../../assets/sports/football.svg';
import uefaSvg from '../../assets/sports/uefa.svg';

interface Match {
    id: string;
    homeTeam: string;
    awayTeam: string;
    time: string;
    competition: string;
    date?: string;
    isLive?: boolean;
    odds?: {
        home: number;
        draw: number;
        away: number;
    };
}

interface MatchListProps {
    matches: Match[];
    title?: string;
}

const CompetitionIcon: React.FC<{ competition: string }> = ({ competition }) => {
    const isUefa = competition.toLowerCase().includes('uefa')
        || competition.toLowerCase().includes('ligue europa')
        || competition.toLowerCase().includes('champions');

    return (
        <div className="relative shrink-0 w-8 h-6">
            <img
                src={footballSvg}
                alt="football"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 object-contain"
            />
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

const MatchCard: React.FC<{ match: Match; index: number }> = ({ match, index }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="bg-white rounded border border-gray-100
                       px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4
                       sm:h-24"
        >
            {/* Compétition — gauche, alignée en haut */}
            <div className="flex items-center gap-1.5 sm:self-start sm:pt-1 sm:flex-col sm:items-start sm:min-w-[160px]">
                <div className="flex items-center gap-1.5">
                    <CompetitionIcon competition={match.competition} />
                    <span className="text-xs text-gray-400 whitespace-nowrap">
                        {match.competition}
                    </span>
                </div>
                {match.isLive && (
                    <span className="flex items-center gap-1 text-[10px] text-red-500 font-semibold">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                        LIVE
                    </span>
                )}
            </div>

            {/* Équipes + heure — centre */}
            <div className="flex-1 flex items-center justify-center gap-2 sm:gap-3">
                <span className="font-semibold text-sm text-gray-900 truncate text-right">
                    {match.homeTeam}
                </span>
                <span className="text-sm text-gray-500 font-medium tabular-nums shrink-0">
                    {match.time}
                </span>
                <span className="font-semibold text-sm text-gray-900 truncate text-left">
                    {match.awayTeam}
                </span>
            </div>

            {/* Bouton — droite */}
            <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate(`/match/${match.id}`)}
                className="shrink-0 bg-secondary cursor-pointer hover:bg-primary transition-colors
                           text-white text-xs font-semibold rounded px-4 py-2.5
                           whitespace-nowrap w-full sm:w-auto text-center"
            >
                Pronostiquez ce match
            </motion.button>
        </motion.div>
    );
};

const MatchList: React.FC<MatchListProps> = ({ matches }) => {
    if (!matches.length) {
        return (
            <div className="bg-white rounded-xl p-8 text-center">
                <AlertCircle className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-gray-500 text-sm">Aucun match disponible</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {matches.map((match, index) => (
                <MatchCard key={match.id} match={match} index={index} />
            ))}
        </div>
    );
};

export default MatchList;