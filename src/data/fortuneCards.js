// Fortune card data - gacha-style collectibles with rarities
export const RARITIES = {
  COMMON: { name: 'Common', color: '#9CA3AF', chance: 0.60, spinCost: 0 },
  UNCOMMON: { name: 'Uncommon', color: '#10B981', chance: 0.25, spinCost: 0 },
  RARE: { name: 'Rare', color: '#3B82F6', chance: 0.10, spinCost: 0 },
  EPIC: { name: 'Epic', color: '#8B5CF6', chance: 0.04, spinCost: 0 },
  LEGENDARY: { name: 'Legendary', color: '#F59E0B', chance: 0.01, spinCost: 0 },
};

export const FORTUNE_CARDS = [
  // COMMON (60%)
  { id: 1, name: 'Morning Dew', rarity: 'COMMON', emoji: '🌅', fortune: 'A fresh start awaits you today. Embrace new beginnings.' },
  { id: 2, name: 'Gentle Breeze', rarity: 'COMMON', emoji: '🍃', fortune: 'Go with the flow today. Flexibility brings rewards.' },
  { id: 3, name: 'Stepping Stone', rarity: 'COMMON', emoji: '🪨', fortune: 'Small steps lead to great journeys. Keep moving forward.' },
  { id: 4, name: 'Warm Smile', rarity: 'COMMON', emoji: '😊', fortune: 'Your positivity will brighten someone\'s day.' },
  { id: 5, name: 'Lucky Penny', rarity: 'COMMON', emoji: '🪙', fortune: 'A small fortune comes your way. Save wisely.' },
  { id: 6, name: 'Paper Crane', rarity: 'COMMON', emoji: '🦢', fortune: 'Patience and persistence will be rewarded.' },
  { id: 7, name: 'Candle Light', rarity: 'COMMON', emoji: '🕯️', fortune: 'Your inner light guides others. Shine bright.' },
  { id: 8, name: 'Open Door', rarity: 'COMMON', emoji: '🚪', fortune: 'An opportunity knocks. Will you answer?' },
  { id: 9, name: 'Calm Waters', rarity: 'COMMON', emoji: '🌊', fortune: 'Peace comes to those who wait. Stay calm.' },
  { id: 10, name: 'Seed of Hope', rarity: 'COMMON', emoji: '🌱', fortune: 'Plant your dreams today. Watch them grow tomorrow.' },

  // UNCOMMON (25%)
  { id: 11, name: 'Silver Moon', rarity: 'UNCOMMON', emoji: '🌙', fortune: 'Trust your intuition tonight. The moon reveals secrets.' },
  { id: 12, name: 'Four Leaf Clover', rarity: 'UNCOMMON', emoji: '🍀', fortune: 'Luck favors you today. Take a chance!' },
  { id: 13, name: 'Golden Key', rarity: 'UNCOMMON', emoji: '🗝️', fortune: 'A solution to your problem is closer than you think.' },
  { id: 14, name: 'Shooting Star', rarity: 'UNCOMMON', emoji: '🌠', fortune: 'Make a wish! The universe is listening.' },
  { id: 15, name: 'Rainbow Bridge', rarity: 'UNCOMMON', emoji: '🌈', fortune: 'After the storm comes beauty. Keep faith.' },
  { id: 16, name: 'Treasure Map', rarity: 'UNCOMMON', emoji: '🗺️', fortune: 'Follow your curiosity. Adventure awaits.' },
  { id: 17, name: 'Magic Mirror', rarity: 'UNCOMMON', emoji: '🪞', fortune: 'Look within for answers. You know the way.' },
  { id: 18, name: 'Lucky Cat', rarity: 'UNCOMMON', emoji: '🐱', fortune: 'Prosperity beckons. Welcome it with open arms.' },

  // RARE (10%)
  { id: 19, name: 'Crystal Ball', rarity: 'RARE', emoji: '🔮', fortune: 'Your vision will manifest. Believe in your dreams.' },
  { id: 20, name: 'Phoenix Feather', rarity: 'RARE', emoji: '🪶', fortune: 'Rise from your challenges stronger than before.' },
  { id: 21, name: 'Wishing Well', rarity: 'RARE', emoji: '⛲', fortune: 'Your deepest wish is being granted. Be patient.' },
  { id: 22, name: 'Northern Star', rarity: 'RARE', emoji: '⭐', fortune: 'You will guide others to success. Lead with wisdom.' },
  { id: 23, name: 'Dragon Scale', rarity: 'RARE', emoji: '🐉', fortune: 'Great power comes with great responsibility. Use it well.' },
  { id: 24, name: 'Enchanted Rose', rarity: 'RARE', emoji: '🌹', fortune: 'Love blooms in unexpected places. Keep your heart open.' },

  // EPIC (4%)
  { id: 25, name: 'Cosmic Alignment', rarity: 'EPIC', emoji: '🌌', fortune: 'The stars align in your favor. Destiny calls.' },
  { id: 26, name: 'Golden Dragon', rarity: 'EPIC', emoji: '🐲', fortune: 'Immense fortune approaches. Prepare for greatness.' },
  { id: 27, name: 'Philosopher\'s Stone', rarity: 'EPIC', emoji: '💎', fortune: 'Transform your obstacles into opportunities.' },
  { id: 28, name: 'Time Keeper', rarity: 'EPIC', emoji: '⏳', fortune: 'The perfect moment approaches. Be ready to act.' },

  // LEGENDARY (1%)
  { id: 29, name: 'Infinity Lotus', rarity: 'LEGENDARY', emoji: '🪷', fortune: 'Infinite possibilities unfold before you. Choose wisely.' },
  { id: 30, name: 'Celestial Phoenix', rarity: 'LEGENDARY', emoji: '🦅', fortune: 'You are destined for legendary achievements. Soar!' },
];

export const getRandomCard = () => {
  const roll = Math.random();
  let cumulativeChance = 0;
  let selectedRarity = 'COMMON';

  for (const [rarity, data] of Object.entries(RARITIES)) {
    cumulativeChance += data.chance;
    if (roll <= cumulativeChance) {
      selectedRarity = rarity;
      break;
    }
  }

  const cardsOfRarity = FORTUNE_CARDS.filter(card => card.rarity === selectedRarity);
  return cardsOfRarity[Math.floor(Math.random() * cardsOfRarity.length)];
};

export const WHEEL_SEGMENTS = [
  { label: '1 Card', value: 1, color: '#EF4444', chance: 0.35 },
  { label: '2 Cards', value: 2, color: '#F59E0B', chance: 0.25 },
  { label: '3 Cards', value: 3, color: '#10B981', chance: 0.15 },
  { label: '5 Cards', value: 5, color: '#3B82F6', chance: 0.10 },
  { label: 'JACKPOT!', value: 10, color: '#8B5CF6', chance: 0.05 },
  { label: 'Try Again', value: 0, color: '#6B7280', chance: 0.10 },
];

export const spinWheel = () => {
  const roll = Math.random();
  let cumulativeChance = 0;

  for (const segment of WHEEL_SEGMENTS) {
    cumulativeChance += segment.chance;
    if (roll <= cumulativeChance) {
      return segment;
    }
  }
  return WHEEL_SEGMENTS[0];
};
