import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

const SearchBar: React.FC = () => {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-center gap-3 bg-white rounded-lg px-4 py-3
                        border transition-all duration-200
                        ${isFocused ? 'border-primary shadow-sm shadow-red-100' : 'border-gray-200'}`}
        >
            {/* Icône loupe rouge */}
            <Search
                size={18}
                className={`shrink-0 transition-colors duration-200
                            ${isFocused ? 'text-primary' : 'text-gray-400'}`}
            />

            {/* Input */}
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Joueur, équipe, compétition ..."
                className="flex-1 text-sm text-gray-700 placeholder-gray-400
                           bg-transparent outline-none font-medium"
            />

            {/* Bouton clear */}
            {query.length > 0 && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    onClick={() => setQuery('')}
                    className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={16} />
                </motion.button>
            )}
        </motion.div>
    );
};

export default SearchBar;