import { useState, useEffect } from 'react';

const STORAGE_KEY = 'lucksphere_gamestate';

const getInitialState = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Check if it's a new day - reset daily spins
      const today = new Date().toDateString();
      if (parsed.lastSpinDate !== today) {
        parsed.dailySpinsRemaining = 3;
        parsed.lastSpinDate = today;
        parsed.dailyStreak = parsed.lastSpinDate ? parsed.dailyStreak + 1 : 1;
      }
      return parsed;
    } catch (e) {
      console.error('Failed to parse stored state', e);
    }
  }

  return {
    collection: [], // Array of collected card IDs with timestamp
    gems: 100, // Premium currency
    coins: 500, // Free currency
    dailySpinsRemaining: 3,
    bonusSpins: 0,
    lastSpinDate: new Date().toDateString(),
    dailyStreak: 1,
    totalSpins: 0,
    legendaryCount: 0,
    isPremium: false,
  };
};

export const useGameState = () => {
  const [state, setState] = useState(getInitialState);

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addCard = (card) => {
    setState(prev => ({
      ...prev,
      collection: [
        ...prev.collection,
        {
          ...card,
          obtainedAt: Date.now(),
          instanceId: `${card.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        }
      ],
      legendaryCount: card.rarity === 'LEGENDARY' ? prev.legendaryCount + 1 : prev.legendaryCount,
    }));
  };

  const useDailySpin = () => {
    if (state.dailySpinsRemaining > 0) {
      setState(prev => ({
        ...prev,
        dailySpinsRemaining: prev.dailySpinsRemaining - 1,
        totalSpins: prev.totalSpins + 1,
      }));
      return true;
    }
    return false;
  };

  const useBonusSpin = () => {
    if (state.bonusSpins > 0) {
      setState(prev => ({
        ...prev,
        bonusSpins: prev.bonusSpins - 1,
        totalSpins: prev.totalSpins + 1,
      }));
      return true;
    }
    return false;
  };

  const addBonusSpins = (count) => {
    setState(prev => ({
      ...prev,
      bonusSpins: prev.bonusSpins + count,
    }));
  };

  const spendGems = (amount) => {
    if (state.gems >= amount) {
      setState(prev => ({
        ...prev,
        gems: prev.gems - amount,
      }));
      return true;
    }
    return false;
  };

  const addGems = (amount) => {
    setState(prev => ({
      ...prev,
      gems: prev.gems + amount,
    }));
  };

  const spendCoins = (amount) => {
    if (state.coins >= amount) {
      setState(prev => ({
        ...prev,
        coins: prev.coins - amount,
      }));
      return true;
    }
    return false;
  };

  const addCoins = (amount) => {
    setState(prev => ({
      ...prev,
      coins: prev.coins + amount,
    }));
  };

  const setPremium = (value) => {
    setState(prev => ({
      ...prev,
      isPremium: value,
    }));
  };

  const getUniqueCards = () => {
    const seen = new Set();
    return state.collection.filter(card => {
      if (seen.has(card.id)) return false;
      seen.add(card.id);
      return true;
    });
  };

  const getCardCount = (cardId) => {
    return state.collection.filter(card => card.id === cardId).length;
  };

  return {
    ...state,
    addCard,
    useDailySpin,
    useBonusSpin,
    addBonusSpins,
    spendGems,
    addGems,
    spendCoins,
    addCoins,
    setPremium,
    getUniqueCards,
    getCardCount,
  };
};
