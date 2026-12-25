import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './playground.css';
import App from './App';
import { fadeInPictures } from './lib/lazy';

fadeInPictures();

createRoot(document.getElementById('root')).render(<App />);
