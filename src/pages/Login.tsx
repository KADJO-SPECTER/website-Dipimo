import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ identifiant: '', password: '' });
    const [showPwd, setShowPwd] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!form.identifiant || !form.password) {
            setError('Veuillez remplir tous les champs.');
            return;
        }
        setLoading(true);
        // TODO: appel API
        setTimeout(() => { setLoading(false); navigate('/'); }, 1200);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-md"
            >
                {/* Card */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">

                    {/* Header cyan */}
                    <div className="relative px-8 pt-10 pb-8 flex flex-col items-center overflow-hidden"
                        style={{ backgroundColor: '#00BCD4' }}>
                        {/* Décoration grille */}
                        <svg className="absolute left-4 top-4 opacity-20" width="40" height="40" viewBox="0 0 28 28" fill="none">
                            <line x1="9" y1="2" x2="9" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="19" y1="2" x2="19" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="2" y1="9" x2="26" y2="9" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="2" y1="19" x2="26" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <svg className="absolute right-6 bottom-3 opacity-10" width="28" height="28" viewBox="0 0 28 28" fill="none">
                            <line x1="9" y1="2" x2="9" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="19" y1="2" x2="19" y2="26" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="2" y1="9" x2="26" y2="9" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="2" y1="19" x2="26" y2="19" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        </svg>

                        <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-3 ring-2 ring-white/40">
                            <LogIn size={26} className="text-white" />
                        </div>
                        <h1 className="text-white font-bold text-xl">Connexion</h1>
                        <p className="text-white/80 text-xs mt-1 text-center">
                            Utilisez les identifiants fournis par votre administrateur
                        </p>
                    </div>

                    {/* Formulaire */}
                    <form onSubmit={handleSubmit} className="px-8 py-8 space-y-5">

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg px-4 py-2.5"
                            >
                                {error}
                            </motion.div>
                        )}

                        {/* Identifiant */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                Identifiant
                            </label>
                            <input
                                type="text"
                                value={form.identifiant}
                                onChange={e => setForm(f => ({ ...f, identifiant: e.target.value }))}
                                placeholder="Votre identifiant"
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3
                                           text-sm text-gray-800 outline-none
                                           focus:border-cyan-400 focus:bg-white transition-all"
                            />
                        </div>

                        {/* Mot de passe */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                Mot de passe
                            </label>
                            <div className="relative">
                                <input
                                    type={showPwd ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                                    placeholder="Mot de passe généré par l'admin"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 pr-11
                                               text-sm text-gray-800 outline-none
                                               focus:border-cyan-400 focus:bg-white transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPwd(s => !s)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            <p className="text-[10px] text-gray-400">
                                Le mot de passe vous a été fourni par l'administrateur de la plateforme.
                            </p>
                        </div>

                        {/* Bouton */}
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-lg text-white font-semibold text-sm
                                       transition-all disabled:opacity-60"
                            style={{ backgroundColor: '#00BCD4' }}
                        >
                            {loading ? 'Connexion...' : 'Se connecter'}
                        </motion.button>

                        <p className="text-center text-xs text-gray-400">
                            Pas encore de compte ?{' '}
                            <Link to="/register" className="text-cyan-500 font-semibold hover:underline">
                                S'inscrire
                            </Link>
                        </p>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;