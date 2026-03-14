import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Trash2, Percent, Award } from 'lucide-react';

interface Bet {
  id: string;
  match: string;
  selection: string;
  odds: number;
}

const CouponBuilder: React.FC = () => {
  const [bets, setBets] = useState<Bet[]>([
    { id: '1', match: 'Barcelone vs Réal Madrid', selection: 'Barcelone', odds: 2.15 },
    { id: '2', match: 'PSG vs Marseille', selection: 'Les deux équipes marquent', odds: 1.85 },
  ]);
  const [stake, setStake] = useState<number>(10);

  const totalOdds = bets.reduce((acc, bet) => acc * bet.odds, 1);
  const potentialWin = stake * totalOdds;

  const removeBet = (id: string) => {
    setBets(bets.filter(bet => bet.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-linear-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-200"
    >
      {/* En-tête */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-poppins font-semibold text-gray-800">
          Votre coupon
        </h4>
        <span className="font-krona text-xs bg-primary text-white px-2 py-1 rounded-full">
          {bets.length} sélection{bets.length > 1 ? 's' : ''}
        </span>
      </div>

      {/* Liste des paris */}
      <AnimatePresence>
        {bets.map((bet) => (
          <motion.div
            key={bet.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex items-center justify-between bg-white p-3 rounded-lg mb-2 border border-gray-100"
          >
            <div className="flex-1">
              <p className="font-poppins text-xs text-gray-500">{bet.match}</p>
              <p className="font-poppins text-sm font-medium text-gray-800">
                {bet.selection}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-krona text-sm text-primary">{bet.odds.toFixed(2)}</span>
              <button
                onClick={() => removeBet(bet.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Mise et gains */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-poppins text-sm text-gray-600">Mise (€)</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setStake(Math.max(1, stake - 1))}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
            >
              <Minus size={16} />
            </button>
            <input
              type="number"
              value={stake}
              onChange={(e) => setStake(Math.max(1, Number(e.target.value)))}
              className="w-20 text-center font-poppins border rounded-lg py-1"
              min="1"
              step="1"
            />
            <button
              onClick={() => setStake(stake + 1)}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-poppins text-sm text-gray-600">Cote totale</span>
          <span className="font-krona text-lg font-bold text-primary">
            {totalOdds.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
          <span className="font-poppins text-sm font-medium text-gray-700">
            Gains potentiels
          </span>
          <span className="font-krona text-xl font-bold text-green-600">
            {potentialWin.toFixed(2)} €
          </span>
        </div>
      </div>

      {/* Bouton de validation */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 bg-linear-to-r from-primary to-secondary text-white font-poppins font-medium py-3 rounded-lg hover:shadow-lg transition-shadow"
      >
        Valider le coupon
      </motion.button>

      {/* Statistiques */}
      <div className="flex items-center justify-between mt-3 text-xs">
        <div className="flex items-center text-gray-500">
          <Percent size={14} className="mr-1" />
          <span>Retour sur investissement: +{(totalOdds - 1) * 100}%</span>
        </div>
        <div className="flex items-center text-gray-500">
          <Award size={14} className="mr-1" />
          <span>Niveau de risque: {totalOdds > 5 ? 'Élevé' : totalOdds > 3 ? 'Moyen' : 'Faible'}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default CouponBuilder;