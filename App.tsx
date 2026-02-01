
import React, { useState, useEffect, useCallback } from 'react';
import { ScreenState, Category, Video, ParentSettings } from './types';
import { MOCK_VIDEOS, CATEGORIES } from './constants';
import Header from './components/Header';
import HomeGrid from './components/HomeGrid';
import VideoPlayer from './components/VideoPlayer';
import CategoryView from './components/CategoryView';
import ParentalControl from './components/ParentalControl';
import TimeOutScreen from './components/TimeOutScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>('home');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [settings, setSettings] = useState<ParentSettings>({
    timeLimitMinutes: 30,
    startTime: Date.now(),
    approvedCategories: ['Cartoons', 'Animals', 'Rhymes', 'Learning']
  });
  const [timeLeft, setTimeLeft] = useState<number>(30 * 60); // seconds

  // Timer logic for Parental Control
  useEffect(() => {
    if (screen === 'time-out') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          setScreen('time-out');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [screen]);

  const handleCategorySelect = (cat: Category) => {
    setActiveCategory(cat);
    setScreen('category');
  };

  const handleVideoSelect = (video: Video) => {
    setActiveVideo(video);
    setScreen('player');
  };

  const handleBack = () => {
    if (screen === 'player') setScreen('category');
    else if (screen === 'category' || screen === 'parental') setScreen('home');
  };

  const handleUpdateSettings = (newSettings: ParentSettings) => {
    setSettings(newSettings);
    setTimeLeft(newSettings.timeLimitMinutes * 60);
    setScreen('home');
  };

  const filteredVideos = MOCK_VIDEOS.filter(v => 
    (activeCategory === 'All' || v.category === activeCategory) &&
    settings.approvedCategories.includes(v.category)
  );

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl border-x border-gray-200">
      {screen !== 'player' && screen !== 'time-out' && (
        <Header 
          onParentClick={() => setScreen('parental')} 
          timeLeft={timeLeft}
          isHome={screen === 'home'}
          onBack={handleBack}
          title={screen === 'category' ? activeCategory : 'Kids Fun!'}
        />
      )}

      <main className="flex-1 overflow-y-auto pb-8">
        {screen === 'home' && (
          <HomeGrid 
            categories={CATEGORIES.filter(c => settings.approvedCategories.includes(c.id))} 
            onSelect={handleCategorySelect} 
          />
        )}

        {screen === 'category' && (
          <CategoryView 
            videos={filteredVideos} 
            onVideoSelect={handleVideoSelect} 
            category={activeCategory}
          />
        )}

        {screen === 'player' && activeVideo && (
          <VideoPlayer 
            video={activeVideo} 
            onClose={() => setScreen('category')} 
            onNext={(v) => setActiveVideo(v)}
            playlist={filteredVideos}
          />
        )}

        {screen === 'parental' && (
          <ParentalControl 
            settings={settings} 
            onSave={handleUpdateSettings}
            onCancel={() => setScreen('home')}
          />
        )}

        {screen === 'time-out' && (
          <TimeOutScreen onReset={() => setScreen('parental')} />
        )}
      </main>

      {/* Decorative floating clouds/shapes */}
      <div className="fixed -bottom-10 -left-10 w-40 h-40 bg-yellow-200 rounded-full opacity-20 pointer-events-none z-0"></div>
      <div className="fixed -top-10 -right-10 w-64 h-64 bg-pink-200 rounded-full opacity-20 pointer-events-none z-0"></div>
    </div>
  );
};

export default App;
