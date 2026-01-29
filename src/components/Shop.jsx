import { useState } from 'react';
import './Shop.css';

const SHOP_ITEMS = {
  gems: [
    { id: 'gems_100', name: 'Gem Pouch', gems: 100, price: '$0.99', popular: false },
    { id: 'gems_500', name: 'Gem Bag', gems: 500, price: '$3.99', popular: true, bonus: '+50 bonus!' },
    { id: 'gems_1200', name: 'Gem Chest', gems: 1200, price: '$7.99', popular: false, bonus: '+200 bonus!' },
    { id: 'gems_3000', name: 'Gem Vault', gems: 3000, price: '$14.99', popular: false, bonus: '+600 bonus!' },
  ],
  spins: [
    { id: 'spins_5', name: '5 Spins', spins: 5, gemCost: 50 },
    { id: 'spins_15', name: '15 Spins', spins: 15, gemCost: 120, bonus: '+3 bonus!' },
    { id: 'spins_50', name: '50 Spins', spins: 50, gemCost: 350, bonus: '+15 bonus!' },
  ],
  premium: {
    id: 'premium_monthly',
    name: 'LuckSphere Premium',
    price: '$4.99/month',
    features: [
      '🚫 No Ads',
      '🎰 5 Daily Spins (instead of 3)',
      '💎 100 Gems Monthly',
      '⭐ Exclusive Premium Cards',
      '🌟 2x Streak Bonuses',
    ]
  }
};

const Shop = ({ gameState }) => {
  const [activeTab, setActiveTab] = useState('gems');
  const [showPurchaseModal, setShowPurchaseModal] = useState(null);

  const handleGemPurchase = (item) => {
    // In production, this would integrate with App Store/Play Store
    setShowPurchaseModal({
      type: 'iap',
      item,
      message: `Purchase ${item.gems} gems for ${item.price}?`,
      onConfirm: () => {
        // Simulate purchase
        alert(`🎉 Thank you for your purchase! (In production, this would process real payment via App Store/Google Play)`);
        gameState.addGems(item.gems);
        setShowPurchaseModal(null);
      }
    });
  };

  const handleSpinPurchase = (item) => {
    if (gameState.gems >= item.gemCost) {
      setShowPurchaseModal({
        type: 'gems',
        item,
        message: `Spend ${item.gemCost} gems for ${item.spins} spins?`,
        onConfirm: () => {
          gameState.spendGems(item.gemCost);
          gameState.addBonusSpins(item.spins);
          setShowPurchaseModal(null);
        }
      });
    } else {
      alert('Not enough gems! Purchase more in the Gems tab.');
    }
  };

  const handlePremiumPurchase = () => {
    setShowPurchaseModal({
      type: 'subscription',
      item: SHOP_ITEMS.premium,
      message: `Subscribe to LuckSphere Premium for ${SHOP_ITEMS.premium.price}?`,
      onConfirm: () => {
        alert(`🎉 Welcome to Premium! (In production, this would process real subscription via App Store/Google Play)`);
        gameState.setPremium(true);
        gameState.addGems(100);
        setShowPurchaseModal(null);
      }
    });
  };

  const watchAdForCoins = () => {
    alert('🎬 Watching ad... (In production, this would show a rewarded video ad)');
    setTimeout(() => {
      gameState.addCoins(50);
      alert('🎁 You earned 50 coins!');
    }, 1000);
  };

  return (
    <div className="shop-container">
      <div className="shop-header">
        <h2>🛒 Shop</h2>
        <div className="currency-display">
          <div className="currency gems">
            <span className="currency-icon">💎</span>
            <span>{gameState.gems}</span>
          </div>
          <div className="currency coins">
            <span className="currency-icon">🪙</span>
            <span>{gameState.coins}</span>
          </div>
        </div>
      </div>

      <div className="shop-tabs">
        <button
          className={`tab ${activeTab === 'gems' ? 'active' : ''}`}
          onClick={() => setActiveTab('gems')}
        >
          💎 Gems
        </button>
        <button
          className={`tab ${activeTab === 'spins' ? 'active' : ''}`}
          onClick={() => setActiveTab('spins')}
        >
          🎰 Spins
        </button>
        <button
          className={`tab ${activeTab === 'premium' ? 'active' : ''}`}
          onClick={() => setActiveTab('premium')}
        >
          ⭐ Premium
        </button>
      </div>

      <div className="shop-content">
        {activeTab === 'gems' && (
          <div className="gems-section">
            <p className="section-desc">Purchase gems to buy spins and unlock premium features!</p>
            <div className="items-grid">
              {SHOP_ITEMS.gems.map(item => (
                <div
                  key={item.id}
                  className={`shop-item gem-item ${item.popular ? 'popular' : ''}`}
                  onClick={() => handleGemPurchase(item)}
                >
                  {item.popular && <div className="popular-badge">BEST VALUE</div>}
                  <div className="item-icon">💎</div>
                  <div className="item-name">{item.name}</div>
                  <div className="item-amount">{item.gems} Gems</div>
                  {item.bonus && <div className="item-bonus">{item.bonus}</div>}
                  <button className="buy-button">{item.price}</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'spins' && (
          <div className="spins-section">
            <p className="section-desc">Use gems to get more spins and collect more cards!</p>
            <div className="items-grid">
              {SHOP_ITEMS.spins.map(item => (
                <div
                  key={item.id}
                  className={`shop-item spin-item ${gameState.gems >= item.gemCost ? '' : 'insufficient'}`}
                  onClick={() => handleSpinPurchase(item)}
                >
                  <div className="item-icon">🎰</div>
                  <div className="item-name">{item.name}</div>
                  <div className="item-amount">{item.spins} Spins</div>
                  {item.bonus && <div className="item-bonus">{item.bonus}</div>}
                  <button className="buy-button gem-cost">
                    <span className="gem-icon">💎</span> {item.gemCost}
                  </button>
                </div>
              ))}
            </div>

            <div className="free-rewards">
              <h3>🎁 Free Rewards</h3>
              <button className="ad-reward-button" onClick={watchAdForCoins}>
                📺 Watch Ad for 50 Coins
              </button>
            </div>
          </div>
        )}

        {activeTab === 'premium' && (
          <div className="premium-section">
            {gameState.isPremium ? (
              <div className="premium-active">
                <div className="premium-badge">⭐ PREMIUM ACTIVE ⭐</div>
                <p>Thank you for being a Premium member!</p>
                <div className="premium-perks">
                  {SHOP_ITEMS.premium.features.map((feature, i) => (
                    <div key={i} className="perk">{feature}</div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="premium-offer">
                <div className="premium-card">
                  <div className="premium-header">
                    <span className="premium-icon">👑</span>
                    <h3>{SHOP_ITEMS.premium.name}</h3>
                  </div>
                  <div className="premium-features">
                    {SHOP_ITEMS.premium.features.map((feature, i) => (
                      <div key={i} className="feature">{feature}</div>
                    ))}
                  </div>
                  <button className="premium-button" onClick={handlePremiumPurchase}>
                    Subscribe for {SHOP_ITEMS.premium.price}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {showPurchaseModal && (
        <div className="purchase-modal-overlay" onClick={() => setShowPurchaseModal(null)}>
          <div className="purchase-modal" onClick={e => e.stopPropagation()}>
            <h3>Confirm Purchase</h3>
            <p>{showPurchaseModal.message}</p>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setShowPurchaseModal(null)}>
                Cancel
              </button>
              <button className="confirm-btn" onClick={showPurchaseModal.onConfirm}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
