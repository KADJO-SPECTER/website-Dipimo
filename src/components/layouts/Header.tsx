import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    // Déterminer le lien actif
    const isActive = (path: string) => {
        if (path === '/sport' && location.pathname === '/') return true;
        return location.pathname === path;
    };

    return (
        <header className="bg-primary sticky top-0 z-50">
            <div className="container mx-auto px-4">
                {/* Première ligne : Logo + Navigation */}
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo et Navigation Desktop */}
                    <div className="flex items-center space-x-10">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="font-krona text-xl lg:text-2xl font-bold bg-white p-2 rounded"
                        >
                            <span className="text-secondary">Prono</span>
                            <span className="text-primary">Sport</span>
                        </motion.div>

                        {/* Navigation Desktop */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            {[
                                { name: 'Sport', href: '/' },
                                { name: 'Live-Trader', href: '/live-trader' },
                                { name: 'Analyses', href: '/analyses' },
                            ].map((item) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    whileHover={{ y: -2 }}
                                    className={`font-medium font-krona transition-colors ${isActive(item.href)
                                        ? 'text-white'
                                        : 'text-white/70 hover:text-white'
                                        }`}
                                >
                                    {item.name}
                                </motion.a>
                            ))}
                        </nav>
                    </div>

                    {/* Boutons inscription/connexion */}
                    <div className="font-semibold hidden lg:flex font-sans relative items-center space-x-2">
                        <Link to="/register">
                            <button className="bg-white p-2 rounded font-sans text-primary font-semibold cursor-pointer hover:text-secondary transition-colors">
                                Inscription
                            </button>
                        </Link>
                        <Link to="/login">
                            <button className="bg-white/30 font-sans p-2 rounded text-white cursor-pointer font-semibold hover:bg-white/40 transition-colors">
                                Connexion
                            </button>
                        </Link>
                    </div>

                    {/* Bouton Menu Mobile */}
                    <div className="flex items-center lg:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 hover:bg-white/20 rounded-full"
                        >
                            {isMenuOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
                        </button>
                    </div>
                </div>

                {/* Menu Mobile */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="lg:hidden py-4 border-t border-white/20"
                        >
                            <nav className="flex flex-col space-y-4">
                                {[
                                    { name: 'Sport', href: '/' },
                                    { name: 'Live-Trader', href: '/live-trader' },
                                    { name: 'Analyses', href: '/analyses' },
                                ].map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={`font-poppins font-medium py-2 transition-colors ${isActive(item.href)
                                            ? 'text-white'
                                            : 'text-white/70 hover:text-white'
                                            }`}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item.name}
                                    </a>
                                ))}
                                <div className="flex space-x-2 pt-2">
                                    <Link to="/register" className="flex-1">
                                        <button className="w-full bg-white p-2 rounded font-sans text-primary font-semibold">
                                            Inscription
                                        </button>
                                    </Link>
                                    <Link to="/login" className="flex-1">
                                        <button className="w-full bg-white/30 p-2 rounded text-white font-sans font-semibold">
                                            Connexion
                                        </button>
                                    </Link>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
};

export default Header;