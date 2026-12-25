import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './playground.css';
import App from './App';
import { fadeInPictures } from './lib/lazy';
import { startStats } from './lib/stats';

fadeInPictures();
startStats();

createRoot(document.getElementById('root')).render(<App />);
