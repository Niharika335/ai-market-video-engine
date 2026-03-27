import React, { useState } from 'react';
import { Play, Activity, TrendingUp, TrendingDown, Zap, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

const mockStocks = [
  { symbol: 'NIFTY 50', price: '22,453.30', change: '+1.2%', up: true, desc: 'Market Sentiment: Bullish' },
  { symbol: 'RELIANCE', price: '2,950.40', change: '+2.4%', up: true, desc: 'Breaking out of resistance' },
  { symbol: 'HDFCBANK', price: '1,450.90', change: '-0.8%', up: false, desc: 'Consolidating near support' },
  { symbol: 'TATASTEEL', price: '165.20', change: '+5.1%', up: true, desc: 'Strong volume breakout' },
];

const Dashboard = ({ onGenerate }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}
    >
      <section style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', paddingTop: '40px' }}>
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            borderRadius: '20px',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            color: 'var(--accent-blue)',
            fontSize: '0.9rem',
            fontWeight: 600,
            marginBottom: '32px'
          }}
        >
          <Zap size={16} /> Live Market Data Synced
        </motion.div>
        
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '24px', fontWeight: 700 }}
        >
          Turn Market Data into <br/>
          <span className="gradient-text">Viral Short Videos</span>
        </motion.h2>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px', lineHeight: 1.6 }}
        >
          Empowering India's 14+ crore retail investors with instant, AI-generated, visually rich market summaries. <strong>Zero editing required.</strong>
        </motion.p>

        <motion.div
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.5, duration: 0.5 }}
        >
          <button className="btn-primary pulse-button" style={{ padding: '20px 40px', fontSize: '1.2rem', borderRadius: '16px' }} onClick={() => onGenerate({ topic: 'NIFTY 50' })}>
            <Play fill="currentColor" size={24} /> Generate Today's Market Reel
          </button>
        </motion.div>
      </section>

      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <BarChart2 size={24} color="var(--accent-purple)" />
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Trending Ideas</h3>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {mockStocks.map((stock, i) => (
            <motion.div 
              key={stock.symbol}
              className="glass-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + (i * 0.1) }}
              style={{ padding: '24px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
              whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.06)' }}
              onClick={() => onGenerate({ topic: stock.symbol })}
            >
              <div style={{ position: 'absolute', top: 0, right: 0, padding: '16px', opacity: 0.2 }}>
                <Activity size={64} />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600 }}>{stock.symbol}</h3>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '4px',
                  color: stock.up ? 'var(--accent-green)' : 'var(--accent-red)',
                  fontWeight: 600,
                  background: stock.up ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '0.9rem'
                }}>
                  {stock.up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {stock.change}
                </div>
              </div>
              
              <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '8px' }}>₹{stock.price}</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{stock.desc}</p>
              
              <div style={{ marginTop: '24px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
                <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center', background: 'transparent' }}>
                  <Play size={16} /> Generate Video
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Dashboard;
