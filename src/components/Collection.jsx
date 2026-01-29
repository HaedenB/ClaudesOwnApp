import { useState } from 'react';
import { FORTUNE_CARDS, RARITIES } from '../data/fortuneCards';
import './Collection.css';

const Collection = ({ gameState }) => {
  const [filter, setFilter] = useState('ALL');
  const [selectedCard, setSelectedCard] = useState(null);

  const uniqueCards = gameState.getUniqueCards();
  const collectionProgress = (uniqueCards.length / FORTUNE_CARDS.length) * 100;

  const filteredCards = filter === 'ALL'
    ? FORTUNE_CARDS
    : FORTUNE_CARDS.filter(card => card.rarity === filter);

  const isOwned = (cardId) => {
    return gameState.collection.some(c => c.id === cardId);
  };

  const getCount = (cardId) => {
    return gameState.getCardCount(cardId);
  };

  const getRarityStats = () => {
    const stats = {};
    Object.keys(RARITIES).forEach(rarity => {
      const total = FORTUNE_CARDS.filter(c => c.rarity === rarity).length;
      const owned = uniqueCards.filter(c => c.rarity === rarity).length;
      stats[rarity] = { owned, total };
    });
    return stats;
  };

  const rarityStats = getRarityStats();

  return (
    <div className="collection-container">
      <div className="collection-header">
        <h2>📚 Card Collection</h2>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${collectionProgress}%` }}
          />
          <span className="progress-text">
            {uniqueCards.length}/{FORTUNE_CARDS.length} ({collectionProgress.toFixed(1)}%)
          </span>
        </div>
      </div>

      <div className="rarity-stats">
        {Object.entries(rarityStats).map(([rarity, stats]) => (
          <div
            key={rarity}
            className={`rarity-stat ${filter === rarity ? 'active' : ''}`}
            onClick={() => setFilter(filter === rarity ? 'ALL' : rarity)}
            style={{ borderColor: RARITIES[rarity].color }}
          >
            <span className="rarity-name" style={{ color: RARITIES[rarity].color }}>
              {RARITIES[rarity].name}
            </span>
            <span className="rarity-count">{stats.owned}/{stats.total}</span>
          </div>
        ))}
      </div>

      <div className="cards-grid">
        {filteredCards.map(card => {
          const owned = isOwned(card.id);
          const count = getCount(card.id);

          return (
            <div
              key={card.id}
              className={`collection-card ${owned ? 'owned' : 'locked'} rarity-${card.rarity.toLowerCase()}`}
              onClick={() => owned && setSelectedCard(card)}
            >
              {owned ? (
                <>
                  <div className="card-emoji">{card.emoji}</div>
                  <div className="card-name">{card.name}</div>
                  {count > 1 && <div className="card-count">×{count}</div>}
                </>
              ) : (
                <>
                  <div className="card-emoji locked-emoji">❓</div>
                  <div className="card-name">???</div>
                </>
              )}
              <div
                className="rarity-indicator"
                style={{ backgroundColor: RARITIES[card.rarity].color }}
              />
            </div>
          );
        })}
      </div>

      {selectedCard && (
        <div className="card-detail-overlay" onClick={() => setSelectedCard(null)}>
          <div
            className={`card-detail rarity-${selectedCard.rarity.toLowerCase()}`}
            onClick={e => e.stopPropagation()}
          >
            <div className="detail-emoji">{selectedCard.emoji}</div>
            <h3>{selectedCard.name}</h3>
            <div
              className="detail-rarity"
              style={{ color: RARITIES[selectedCard.rarity].color }}
            >
              {RARITIES[selectedCard.rarity].name}
            </div>
            <div className="detail-fortune">"{selectedCard.fortune}"</div>
            <div className="detail-count">
              Owned: {getCount(selectedCard.id)}×
            </div>
            <button className="close-detail" onClick={() => setSelectedCard(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collection;
