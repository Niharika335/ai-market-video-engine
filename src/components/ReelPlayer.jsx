import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Download, ArrowLeft, Heart, MessageCircle } from 'lucide-react';

const ReelPlayer = ({ data, onReset }) => {
  const topic = data ? data.topic : 'NIFTY 50';

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0', position: 'relative' }}>
      <button 
        className="btn-secondary" 
        onClick={onReset} 
        style={{ position: 'absolute', top: '0px', left: '0px', zIndex: 10 }}
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <motion.div 
        initial={{ y: 80, scale: 0.9, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        style={{
          width: '380px',
          height: '680px',
          borderRadius: '32px',
          background: '#111',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.15)',
        }}
      >
        {/* Background Visuals - Simulated Video */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(180deg, rgba(15,15,19,0) 30%, rgba(15,15,19,0.95) 100%), url(https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop) center/cover',
          filter: 'brightness(0.7) contrast(1.2)'
        }} />

        {/* Dynamic Chart Animation (CSS/JS simulation) */}
        <div style={{ position: 'absolute', top: '25%', left: 0, right: 0, height: '30%', display: 'flex', alignItems: 'flex-end', padding: '0 20px', gap: '8px' }}>
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: '10%' }}
              animate={{ height: [`${20 + Math.random() * 30}%`, `${40 + Math.random() * 60}%`, `${30 + Math.random() * 40}%`] }}
              transition={{ repeat: Infinity, duration: 1.5 + Math.random() * 2, ease: "easeInOut" }}
              style={{
                flex: 1,
                background: 'linear-gradient(0deg, var(--accent-green), transparent)',
                borderRadius: '4px 4px 0 0',
                opacity: 0.8
              }}
            />
          ))}
        </div>

        {/* Overlay Content */}
        <div style={{ position: 'absolute', bottom: '130px', left: '20px', right: '70px' }}>
          <motion.div 
            initial={{ x: -25, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            style={{ 
              background: 'rgba(59, 130, 246, 0.4)', 
              backdropFilter: 'blur(8px)',
              padding: '6px 14px', 
              borderRadius: '20px', 
              display: 'inline-block',
              marginBottom: '16px',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)'
            }}
          >
            📊 {topic} AI Snippet
          </motion.div>
          <motion.h3 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '12px', textShadow: '0 4px 20px rgba(0,0,0,0.8)', lineHeight: 1.2 }}
          >
            Market breaks key resistance today! 🚀
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.5, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
          >
            Watch out for the next target zones. Retail investors are buying the dip heavily. #stockmarket #investing
          </motion.p>
        </div>

        {/* AI Voice Waveform Display */}
        <div style={{ position: 'absolute', bottom: '24px', left: '20px', right: '20px', display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(255,255,255,0.1)', padding: '12px 16px', borderRadius: '20px', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ minWidth: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-pink))', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 0 15px rgba(139, 92, 246, 0.5)' }}>
            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${topic.replace(' ', '')}`} alt="AI Agent" style={{ width: '32px', height: '32px' }} />
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px', height: '24px' }}>
            {[...Array(18)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: ['20%', '100%', '30%'] }}
                transition={{ repeat: Infinity, duration: 0.4 + Math.random() * 0.4, ease: "easeInOut" }}
                style={{ flex: 1, background: 'var(--accent-purple)', borderRadius: '4px' }}
              />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div style={{ position: 'absolute', bottom: '140px', right: '16px', display: 'flex', flexDirection: 'column', gap: '28px', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <button style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', border: 'none', borderRadius: '50%', width: '52px', height: '52px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', cursor: 'pointer', transition: 'all 0.2s' }}>
              <Heart size={26} />
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>12.4K</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <button style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', border: 'none', borderRadius: '50%', width: '52px', height: '52px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', cursor: 'pointer', transition: 'all 0.2s' }}>
              <MessageCircle size={26} />
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>842</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <button style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', border: 'none', borderRadius: '50%', width: '52px', height: '52px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', cursor: 'pointer', transition: 'all 0.2s' }}>
              <Share2 size={26} />
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>Share</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
            <button className="pulse-button" style={{ background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))', border: 'none', borderRadius: '50%', width: '52px', height: '52px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', cursor: 'pointer' }}>
              <Download size={24} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReelPlayer;
