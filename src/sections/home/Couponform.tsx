import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PenLine } from 'lucide-react';

const CouponForm: React.FC = () => {
    const [form, setForm] = useState({
        nombreCote: '',
        nombreMatch: '',
        nombreCoupon: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = () => {
        console.log('Coupon créé :', form);
    };

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-10"
        >
            {/* En-tête sombre */}
            <div className="px-5 py-3.5 flex items-center gap-2">
                <PenLine size={16} className="text-secondary" />
                <span className="text-secondary text-lg font-semibold">
                    Créer un coupon de matchs
                </span>
            </div>

            {/* Corps */}
            <div className=" bg-white px-6 py-6 space-y-5 rounded shadow">
                {/* Champs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {[
                        { label: 'Nombre de côte', name: 'nombreCote' },
                        { label: 'Nombre de match', name: 'nombreMatch' },
                        { label: 'Nombre de coupon', name: 'nombreCoupon' },
                    ].map((field) => (
                        <div key={field.name} className="flex flex-col gap-1.5">
                            <label className="text-sm text-gray-700 font-medium">
                                {field.label}
                            </label>
                            <input
                                type="number"
                                name={field.name}
                                value={form[field.name as keyof typeof form]}
                                onChange={handleChange}
                                className="bg-gray-100 rounded-md px-3 py-2.5 text-sm text-gray-800
                                           outline-none border border-transparent
                                           focus:border-blue-400 focus:bg-white transition-all"
                            />
                        </div>
                    ))}
                </div>

                {/* Bouton */}
                <div className="flex justify-center pt-1">
                    <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={handleSubmit}
                        className="bg-secondary hover:bg-primary cursor-pointer transition-colors
                                   text-white font-semibold text-sm
                                   rounded-md px-16 py-3 w-full max-w-sm"
                    >
                        Créer un coupon de match
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default CouponForm;