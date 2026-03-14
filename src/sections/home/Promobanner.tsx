import React from 'react';
import { motion } from 'framer-motion';

/* Icône grille / hashtag décorative */
const GridIcon = ({ size = 28, opacity = 1 }: { size?: number; opacity?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity }}
    >
        {/* lignes verticales */}
        <line x1="9" y1="2" x2="9" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="19" y1="2" x2="19" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
        {/* lignes horizontales */}
        <line x1="2" y1="9" x2="26" y2="9" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="2" y1="19" x2="26" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const PromoBanner: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative w-full flex items-center justify-center
                       rounded-lg bg-primary px-6 py-4 overflow-hidden h-28"
        >
            {/* Icône gauche */}
            <div className="absolute left-5 top-1/2 -translate-y-1/2">
                <GridIcon size={32} opacity={0.9} />
            </div>

            {/* Texte centré */}
            <p className="text-white font-bold text-lg text-center px-14 leading-snug">
                Vos meilleurs pronostics sportifs commencent ici !
            </p>

            {/* Icône droite (plus petite, en bas) */}
            <div className="absolute right-5 bottom-3">
                <GridIcon size={20} opacity={0.6} />
            </div>
        </motion.div>
    );
};

export default PromoBanner;