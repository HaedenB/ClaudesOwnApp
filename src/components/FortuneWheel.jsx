import { useState, useRef } from 'react';
import { WHEEL_SEGMENTS, spinWheel, getRandomCard } from '../data/fortuneCards';
import './FortuneWheel.css';

const FortuneWheel = ({ gameState, onCardObtained }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [obtainedCards, setObtainedCards] = useState([]);
  const [showCards, setShowCards] = useState(false);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef(null);

  const canSpin = gameState.dailySpinsRemaining > 0 || gameState.bonusSpins > 0;

  const handleSpin = () => {
    if (isSpinning || !canSpin) return;

    // Use daily spin first, then bonus
    const usedDailySpin = gameState.useDailySpin();
    if (!usedDailySpin) {
      gameState.useBonusSpin();
    }

    setIsSpinning(true);
    setResult(null);
    setObtainedCards([]);
    setShowCards(false);

    const spinResult = spinWheel();

    // Calculate rotation - at least 5 full rotations plus landing position
    const segmentAngle = 360 / WHEEL_SEGMENTS.length;
    const segmentIndex = WHEEL_SEGMENTS.findIndex(s => s.label === spinResult.label);
    const targetAngle = 360 - (segmentIndex * segmentAngle) - (segmentAngle / 2);
    const totalRotation = rotation + 1800 + targetAngle + (Math.random() * 20 - 10);

    setRotation(totalRotation);

    // Wait for spin animation to complete
    setTimeout(() => {
      setIsSpinning(false);
      setResult(spinResult);

      if (spinResult.value > 0) {
        // Generate cards
        const cards = [];
        for (let i = 0; i < spinResult.value; i++) {
          const card = getRandomCard();
          cards.push(card);
          gameState.addCard(card);
        }
        setObtainedCards(cards);

        // Show cards with delay
        setTimeout(() => {
          setShowCards(true);
          if (onCardObtained) {
            cards.forEach(card => onCardObtained(card));
          }
        }, 500);
      }
    }, 4000);
  };

  const watchAdForSpin = () => {
    // Simulate watching an ad
    alert('🎬 Watching ad... (In production, this would show a real ad)');
    setTimeout(() => {
      gameState.addBonusSpins(1);
      alert('🎁 You earned 1 bonus spin!');
    }, 1000);
  };

  const closeCards = () => {
    setShowCards(false);
    setObtainedCards([]);
    setResult(null);
  };

  return (
    <div className="fortune-wheel-container">
      <div className="spin-info">
        <div className="spin-counter">
          <span className="spin-icon">🎰</span>
          <span>Daily Spins: {gameState.dailySpinsRemaining}/3</span>
        </div>
        {gameState.bonusSpins > 0 && (
          <div className="bonus-counter">
            <span className="spin-icon">⭐</span>
            <span>Bonus: {gameState.bonusSpins}</span>
          </div>
        )}
        <div className="streak-counter">
          <span className="spin-icon">🔥</span>
          <span>Streak: {gameState.dailyStreak} days</span>
        </div>
      </div>

      <div className="wheel-wrapper">
        <div className="wheel-pointer">▼</div>
        <div
          className="wheel"
          ref={wheelRef}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {WHEEL_SEGMENTS.map((segment, index) => {
            const angle = (360 / WHEEL_SEGMENTS.length) * index;
            return (
              <div
                key={segment.label}
                className="wheel-segment"
                style={{
                  '--segment-color': segment.color,
                  '--segment-angle': `${angle}deg`,
                  '--segment-skew': `${90 - (360 / WHEEL_SEGMENTS.length)}deg`,
                }}
              >
                <span className="segment-label">{segment.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="spin-actions">
        <button
          className={`spin-button ${isSpinning ? 'spinning' : ''} ${!canSpin ? 'disabled' : ''}`}
          onClick={handleSpin}
          disabled={isSpinning || !canSpin}
        >
          {isSpinning ? '🌀 Spinning...' : canSpin ? '🎰 SPIN!' : 'No Spins Left'}
        </button>

        {!canSpin && !gameState.isPremium && (
          <button className="ad-button" onClick={watchAdForSpin}>
            📺 Watch Ad for Free Spin
          </button>
        )}
      </div>

      {showCards && obtainedCards.length > 0 && (
        <div className="cards-overlay" onClick={closeCards}>
          <div className="cards-modal" onClick={e => e.stopPropagation()}>
            <h2>🎉 You Got {obtainedCards.length} Card{obtainedCards.length > 1 ? 's' : ''}!</h2>
            <div className="obtained-cards">
              {obtainedCards.map((card, index) => (
                <div
                  key={index}
                  className={`obtained-card rarity-${card.rarity.toLowerCase()}`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="card-emoji">{card.emoji}</div>
                  <div className="card-name">{card.name}</div>
                  <div className="card-rarity">{card.rarity}</div>
                  <div className="card-fortune">"{card.fortune}"</div>
                </div>
              ))}
            </div>
            <button className="close-button" onClick={closeCards}>
              Collect & Continue
            </button>
          </div>
        </div>
      )}

      {result && result.value === 0 && (
        <div className="try-again-message">
          <p>😢 Try Again! Better luck next spin!</p>
        </div>
      )}
    </div>
  );
};

export default FortuneWheel;
