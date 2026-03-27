import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, BrainCircuit, Mic, FileVideo, CheckCircle } from 'lucide-react';

const steps = [
  { id: 1, label: 'Fetching Market Data...', icon: Database },
  { id: 2, label: 'Writing AI Script...', icon: BrainCircuit },
  { id: 3, label: 'Synthesizing Voice...', icon: Mic },
  { id: 4, label: 'Rendering Details...', icon: FileVideo },
];

const GenerationProgress = () => {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(2), 2000);
    const timer2 = setTimeout(() => setCurrentStep(4), 4000);
    const timer3 = setTimeout(() => setCurrentStep(5), 7500); // Ends the process around 8s in App.jsx
    return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel" 
        style={{ padding: '60px', width: '100%', maxWidth: '600px', textAlign: 'center' }}
      >
        <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 40px' }}>
          <div className="pulse-button" style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <BrainCircuit size={48} color="white" className="floating" />
          </div>
        </div>

        <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }} className="gradient-text">Generating Your Video</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', alignItems: 'flex-start', maxWidth: '320px', margin: '0 auto' }}>
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isDone = currentStep > step.id;
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: step.id * 0.2 }}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '20px',
                  color: isDone ? 'var(--accent-green)' : isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  opacity: isDone || isActive ? 1 : 0.5,
                  transform: isActive ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
              >
                {isDone ? <CheckCircle size={32} /> : <Icon size={isActive ? 32 : 28} />}
                <span style={{ fontSize: isActive ? '1.4rem' : '1.2rem', fontWeight: isActive ? 600 : 500, flex: 1, textAlign: 'left' }}>
                  {step.label}
                </span>
                {isActive && (
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    style={{ fontSize: '1.5rem', fontWeight: 600 }}
                  >
                    ...
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default GenerationProgress;
