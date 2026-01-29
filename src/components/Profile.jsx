import { FORTUNE_CARDS, RARITIES } from '../data/fortuneCards';
import './Profile.css';

const Profile = ({ gameState }) => {
  const uniqueCards = gameState.getUniqueCards();

  const stats = [
    { label: 'Total Spins', value: gameState.totalSpins, icon: '🎰' },
    { label: 'Cards Collected', value: uniqueCards.length, icon: '📚' },
    { label: 'Total Cards', value: gameState.collection.length, icon: '🃏' },
    { label: 'Day Streak', value: gameState.dailyStreak, icon: '🔥' },
    { label: 'Legendaries', value: gameState.legendaryCount, icon: '🌟' },
  ];

  const getRarityBreakdown = () => {
    const breakdown = {};
    Object.keys(RARITIES).forEach(rarity => {
      const total = FORTUNE_CARDS.filter(c => c.rarity === rarity).length;
      const owned = uniqueCards.filter(c => c.rarity === rarity).length;
      const percentage = total > 0 ? (owned / total * 100).toFixed(0) : 0;
      breakdown[rarity] = { owned, total, percentage };
    });
    return breakdown;
  };

  const rarityBreakdown = getRarityBreakdown();

  const getRecentCards = () => {
    return [...gameState.collection]
      .sort((a, b) => b.obtainedAt - a.obtainedAt)
      .slice(0, 5);
  };

  const recentCards = getRecentCards();

  const completionPercentage = (uniqueCards.length / FORTUNE_CARDS.length * 100).toFixed(1);

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="avatar">
          {gameState.isPremium ? '👑' : '🎱'}
        </div>
        <div className="player-info">
          <h2>Fortune Seeker</h2>
          {gameState.isPremium && <span className="premium-tag">Premium</span>}
        </div>
      </div>

      <div className="stats-grid">
        {stats.map(stat => (
          <div key={stat.label} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="collection-progress-section">
        <h3>📊 Collection Progress</h3>
        <div className="overall-progress">
          <div className="progress-circle">
            <svg viewBox="0 0 100 100">
              <circle
                className="progress-bg"
                cx="50"
                cy="50"
                r="45"
              />
              <circle
                className="progress-fill"
                cx="50"
                cy="50"
                r="45"
                strokeDasharray={`${completionPercentage * 2.83} 283`}
              />
            </svg>
            <div className="progress-text">
              <span className="percentage">{completionPercentage}%</span>
              <span className="label">Complete</span>
            </div>
          </div>
        </div>

        <div className="rarity-breakdown">
          {Object.entries(rarityBreakdown).map(([rarity, data]) => (
            <div key={rarity} className="rarity-row">
              <div
                className="rarity-name"
                style={{ color: RARITIES[rarity].color }}
              >
                {RARITIES[rarity].name}
              </div>
              <div className="rarity-bar-container">
                <div
                  className="rarity-bar"
                  style={{
                    width: `${data.percentage}%`,
                    backgroundColor: RARITIES[rarity].color,
                  }}
                />
              </div>
              <div className="rarity-count">
                {data.owned}/{data.total}
              </div>
            </div>
          ))}
        </div>
      </div>

      {recentCards.length > 0 && (
        <div className="recent-cards-section">
          <h3>🕐 Recent Cards</h3>
          <div className="recent-cards-list">
            {recentCards.map(card => (
              <div
                key={card.instanceId}
                className={`recent-card rarity-${card.rarity.toLowerCase()}`}
              >
                <span className="card-emoji">{card.emoji}</span>
                <div className="card-info">
                  <span className="card-name">{card.name}</span>
                  <span
                    className="card-rarity"
                    style={{ color: RARITIES[card.rarity].color }}
                  >
                    {card.rarity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="achievements-section">
        <h3>🏆 Milestones</h3>
        <div className="achievements-grid">
          <div className={`achievement ${gameState.totalSpins >= 10 ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">🎰</span>
            <span className="achievement-name">Spinner</span>
            <span className="achievement-desc">10 total spins</span>
          </div>
          <div className={`achievement ${uniqueCards.length >= 10 ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">📚</span>
            <span className="achievement-name">Collector</span>
            <span className="achievement-desc">10 unique cards</span>
          </div>
          <div className={`achievement ${gameState.dailyStreak >= 7 ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">🔥</span>
            <span className="achievement-name">Dedicated</span>
            <span className="achievement-desc">7 day streak</span>
          </div>
          <div className={`achievement ${gameState.legendaryCount >= 1 ? 'unlocked' : 'locked'}`}>
            <span className="achievement-icon">🌟</span>
            <span className="achievement-name">Lucky Star</span>
            <span className="achievement-desc">Get a Legendary</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
