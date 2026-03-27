import React from 'react';
import { TrendingUp, Wallet } from 'lucide-react';

const Header = () => {
  return (
    <header className="glass-panel" style={{
      position: 'fixed',
      top: '16px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'calc(100% - 48px)',
      maxWidth: '1200px',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
          padding: '8px',
          borderRadius: '10px',
          display: 'flex'
        }}>
          <TrendingUp size={24} color="white" />
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
          <span className="gradient-text">AI Market</span> Video Engine
        </h1>
      </div>
      
      <nav style={{ display: 'flex', gap: '32px', display: 'none' }} className="nav-desktop">
        <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>Markets</a>
        <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>Library</a>
        <a href="#" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>Pro Features</a>
      </nav>

      <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
        <Wallet size={16} /> Beta Access
      </button>
    </header>
  );
};

export default Header;
