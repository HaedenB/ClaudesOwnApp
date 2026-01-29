import { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import FortuneWheel from './components/FortuneWheel';
import Collection from './components/Collection';
import Shop from './components/Shop';
import Profile from './components/Profile';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('spin');
  const gameState = useGameState();

  const tabs = [
    { id: 'spin', label: 'Spin', icon: '🎰' },
    { id: 'collection', label: 'Cards', icon: '📚' },
    { id: 'shop', label: 'Shop', icon: '🛒' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'spin':
        return <FortuneWheel gameState={gameState} />;
      case 'collection':
        return <Collection gameState={gameState} />;
      case 'shop':
        return <Shop gameState={gameState} />;
      case 'profile':
        return <Profile gameState={gameState} />;
      default:
        return <FortuneWheel gameState={gameState} />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">🎱</span>
          <span className="logo-text">LuckSphere</span>
        </div>
        <div className="header-stats">
          <div className="stat gems">
            <span className="stat-icon">💎</span>
            <span className="stat-value">{gameState.gems}</span>
          </div>
          <div className="stat coins">
            <span className="stat-icon">🪙</span>
            <span className="stat-value">{gameState.coins}</span>
          </div>
        </div>
      </header>

      <main className="app-content">
        {renderContent()}
      </main>

      <nav className="app-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
