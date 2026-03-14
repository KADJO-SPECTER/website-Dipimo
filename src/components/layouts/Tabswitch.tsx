import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Tab = 'pronostics' | 'prediction';

interface TabSwitchProps {
    onChange?: (tab: Tab) => void;
}

const TabSwitch: React.FC<TabSwitchProps> = ({ onChange }) => {
    const [active, setActive] = useState<Tab>('pronostics');

    const handleChange = (tab: Tab) => {
        setActive(tab);
        onChange?.(tab);
    };

    return (
        <div className="relative flex bg-gray-100 rounded-lg p-1 w-full">
            {/* Fond glissant */}
            <motion.div
                className="absolute top-1 bottom-1 bg-black rounded-md shadow-sm"
                animate={{ left: active === 'pronostics' ? '4px' : '50%', right: active === 'pronostics' ? '50%' : '4px' }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            />

            {/* Onglet Pronostics Journalier */}
            <button
                onClick={() => handleChange('pronostics')}
                className="relative z-10 flex-1 text-sm font-semibold py-2.5 px-4 rounded-md transition-colors duration-200"
                style={{ color: active === 'pronostics' ? 'white' : '#6b7280' }}
            >
                Pronostics Journalier
            </button>

            {/* Onglet Prédiction */}
            <button
                onClick={() => handleChange('prediction')}
                className="relative z-10 flex-1 text-sm font-semibold py-2.5 px-4 rounded-md transition-colors duration-200"
                style={{ color: active === 'prediction' ? 'white' : '#6b7280' }}
            >
                Prédiction
            </button>
        </div>
    );
};

export { TabSwitch, type Tab };
export default TabSwitch;