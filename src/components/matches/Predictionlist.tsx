import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import footballSvg from '../../assets/sports/football.svg';
import uefaSvg from '../../assets/sports/uefa.svg';

interface Prediction {
    id: string;
    homeTeam: string;
    awayTeam: string;
    time: string;
    competition: string;
    chance: number;       // ex: 95
    tip: string;          // ex: "Plus + 1.5 dans le match"
    isLive?: boolean;
}

interface PredictionListProps {
    predictions: Prediction[];
}

/* Même CompetitionIcon que MatchList */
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

/* Couleur du pourcentage selon valeur */
const chanceColor = (chance: number) => {
    if (chance >= 80) return 'text-secondary';
    if (chance >= 60) return 'text-green-500';
    return 'text-orange-400';
};

const PredictionCard: React.FC<{ prediction: Prediction; index: number }> = ({ prediction, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="bg-white rounded border border-gray-100 px-4 py-3 flex items-center gap-4 h-24"
        >
            {/* Gauche — compétition en haut */}
            <div className="self-start pt-1 flex flex-col gap-1 min-w-[160px]">
                <div className="flex items-center gap-1.5">
                    <CompetitionIcon competition={prediction.competition} />
                    <span className="text-xs text-gray-400 whitespace-nowrap">
                        {prediction.competition}
                    </span>
                </div>
                {prediction.isLive && (
                    <span className="flex items-center gap-1 text-[10px] text-red-500 font-semibold ml-0.5">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                        LIVE
                    </span>
                )}
            </div>

            {/* Centre — équipes + heure */}
            <div className="flex-1 flex items-center justify-center gap-3">
                <span className="font-semibold text-sm text-gray-900">{prediction.homeTeam}</span>
                <span className="text-sm text-gray-500 font-medium tabular-nums">{prediction.time}</span>
                <span className="font-semibold text-sm text-gray-900">{prediction.awayTeam}</span>
            </div>

            {/* Droite — % de chance en haut + tip en bas */}
            <div className="self-stretch flex flex-col items-end justify-between py-0.5 min-w-[170px]">
                {/* Pourcentage */}
                <span className={`text-xs font-bold ${chanceColor(prediction.chance)}`}>
                    {prediction.chance} % de chance
                </span>

                {/* Tip — bouton outline */}
                <span className="border border-primary rounded text-xs text-[#6F6F6F]
                                 font-medium px-3 py-1.5 whitespace-nowrap">
                    {prediction.tip}
                </span>
            </div>
        </motion.div>
    );
};

const PredictionList: React.FC<PredictionListProps> = ({ predictions }) => {
    if (!predictions.length) {
        return (
            <div className="bg-white rounded-xl p-8 text-center">
                <AlertCircle className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-gray-500 text-sm">Aucune prédiction disponible</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {predictions.map((pred, index) => (
                <PredictionCard key={pred.id} prediction={pred} index={index} />
            ))}
        </div>
    );
};

export default PredictionList;