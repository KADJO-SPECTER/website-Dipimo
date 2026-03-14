import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import footballSvg from '../../assets/sports/football.svg';
import uefaSvg from '../../assets/sports/uefa.svg';
import ReactCountryFlag from 'react-country-flag';

interface Championship {
    id: string;
    name: string;
    flagIcon: React.ReactNode;
    href: string;
}

const Flag = ({ code }: { code: string }) => (
    <ReactCountryFlag
        countryCode={code}
        svg
        style={{ width: '1.1em', height: '1.1em', borderRadius: '50%' }}
    />
);

const championships: Championship[] = [
    { id: '1', name: 'Top Football Européen', flagIcon: <img src={uefaSvg} alt="UEFA" className="w-5 h-5 object-contain rounded-full" />, href: '/competition/top-football-europeen' },
    { id: '2', name: 'Espagne LaLiga', flagIcon: <Flag code="ES" />, href: '/competition/laliga' },
    { id: '3', name: 'Angl. Premier League', flagIcon: <Flag code="GB-ENG" />, href: '/competition/premier-league' },
    { id: '4', name: 'Allemagne Bundesliga', flagIcon: <Flag code="DE" />, href: '/competition/bundesliga' },
    { id: '5', name: "Ligue 1 McDonald's®", flagIcon: <Flag code="FR" />, href: '/competition/ligue-1' },
    { id: '6', name: 'Italie Serie A', flagIcon: <Flag code="IT" />, href: '/competition/serie-a' },
];

const TopChampionships: React.FC = () => {
    return (
        <>
            <h3 className="font-bold text-black font-krona text-base mb-3">
                Top des compétitions
            </h3>
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-lg font-sans font-bold text-black p-2 border border-gray-100"
            >
                <div className="divide-y divide-gray-100">
                    {championships.map((champ, index) => (
                        <motion.div
                            key={champ.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.04 }}
                            whileHover={{ backgroundColor: '#f9fafb' }}
                            className="rounded-lg transition-colors"
                        >
                            <Link
                                to={champ.href}
                                className="flex items-center gap-3 py-3 px-1 cursor-pointer"
                            >
                                {/* Conteneur élargi pour accueillir le chevauchement horizontal */}
                                <div className="relative shrink-0 w-12 h-8">
                                    {/* Ballon — aligné à gauche */}
                                    <img
                                        src={footballSvg}
                                        alt="football"
                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 object-contain"
                                    />
                                    {/* Drapeau — même hauteur, décalé à droite avec chevauchement */}
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2
                                                     flex items-center justify-center
                                                     text-base leading-none
                                                     bg-white rounded-full ring-1 ring-white
                                                     w-5 h-5">
                                        {champ.flagIcon}
                                    </span>
                                </div>

                                {/* Nom de la compétition */}
                                <span className="text-sm text-gray-700 font-medium leading-tight">
                                    {champ.name}
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default TopChampionships;