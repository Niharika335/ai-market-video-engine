import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import GenerationProgress from './components/GenerationProgress';
import ReelPlayer from './components/ReelPlayer';

function App() {
  const [appState, setAppState] = useState('dashboard');
  const [videoData, setVideoData] = useState(null);

  const handleGenerate = (data) => {
    setAppState('generating');
    
    // Simulate complex AI generation pipeline (8 seconds total)
    setTimeout(() => {
      setVideoData(data);
      setAppState('playing');
    }, 8000); 
  };

  const handleReset = () => {
    setAppState('dashboard');
    setVideoData(null);
  };

  return (
    <>
      <div className="bg-glow-purple"></div>
      <div className="bg-glow-blue"></div>
      
      <Header />
      
      <main className="container" style={{ padding: '120px 24px 60px', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {appState === 'dashboard' && <Dashboard onGenerate={handleGenerate} />}
        {appState === 'generating' && <GenerationProgress />}
        {appState === 'playing' && <ReelPlayer data={videoData} onReset={handleReset} />}
      </main>
    </>
  );
}

export default App;
