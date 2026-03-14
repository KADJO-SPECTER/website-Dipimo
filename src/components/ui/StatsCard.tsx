import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: number | string;
    icon?: LucideIcon;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    color?: 'primary' | 'secondary' | 'success' | 'warning';
    className?: string;
}

const colorVariants = {
    primary: 'from-primary to-primary-600',
    secondary: 'from-secondary to-secondary-600',
    success: 'from-green-500 to-green-600',
    warning: 'from-yellow-500 to-yellow-600',
};

const trendIcons = {
    up: TrendingUp,
    down: TrendingDown,
    neutral: Minus,
};

const trendColors = {
    up: 'text-green-500',
    down: 'text-red-500',
    neutral: 'text-gray-400',
};

const StatsCard: React.FC<StatsCardProps> = ({
    title,
    value,
    icon: Icon,
    trend = 'neutral',
    trendValue,
    color = 'primary',
    className = '',
}) => {
    const TrendIcon = trendIcons[trend];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            className={`bg-white rounded-xl shadow-md overflow-hidden ${className}`}
        >
            {/* Barre de couleur supérieure */}
            <div className={`h-1 bg-linear-to-r ${colorVariants[color]}`} />

            <div className="p-5">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="font-poppins text-sm text-gray-500 mb-1">{title}</p>
                        <h3 className="font-krona text-2xl font-bold text-gray-800">
                            {value}
                        </h3>
                    </div>
                    {Icon && (
                        <div className={`p-3 rounded-lg bg-${color}-50`}>
                            <Icon className={`text-${color}`} size={20} />
                        </div>
                    )}
                </div>

                {(trend || trendValue) && (
                    <div className="flex items-center mt-3 pt-3 border-t border-gray-100">
                        <div className={`flex items-center ${trendColors[trend]} mr-2`}>
                            <TrendIcon size={16} className="mr-1" />
                            <span className="font-poppins text-sm font-medium">
                                {trendValue || (trend === 'up' ? '+12%' : trend === 'down' ? '-5%' : '0%')}
                            </span>
                        </div>
                        <span className="font-poppins text-xs text-gray-400">
                            vs période précédente
                        </span>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default StatsCard;