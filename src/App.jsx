import React, { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { DesignProvider, useDesign } from './lib/design';
import Tabs from './components/Tabs';
import Footer from './components/Footer';
import HomePage from './sections/HomePage';
import ThemeCord from './components/ThemeCord';
import Terminal from './components/TerminalLoader';
import { lazyPart } from './lib/lazy';
import { cameForProject } from './lib/route';

const ProjectPage = lazyPart(() => import('./sections/ProjectPage'));

function Shell() {
  const { z, vh } = useDesign();
  const [activeTab, setActiveTab] = useState('home');
  const [project, setProject] = useState(null);
  const [computerOn, setComputerOn] = useState(cameForProject);
  const [mode, setMode] = useState('home');
  const footerRef = useRef(null);
  const savedScroll = useRef(0);
  const isAutoScrolling = useRef(false);
  const autoScrollTimer = useRef(null);
  const syncTab = useRef(() => {});
  const goal = useRef(null); // where a clicked tab is heading: { top, tries }
  // The page stopped moving during a tab jump. On a slow computer that can happen half-way, so finish the trip.
  const arrive = useRef(() => {
    const g = goal.current;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    if (g && g.tries > 0 && Math.abs(window.scrollY - Math.min(g.top, end)) > 6) {
      g.tries -= 1;
      window.scrollTo({ top: g.top, behavior: 'smooth' });
      autoScrollTimer.current = setTimeout(() => arrive.current(), 1000);
      return;
    }
    goal.current = null;
    isAutoScrolling.current = false;
    syncTab.current();
  });
  // the visitor scrolling by hand always wins over a tab jump
  useEffect(() => {
    const mine = () => { goal.current = null; if (isAutoScrolling.current) { isAutoScrolling.current = false; clearTimeout(autoScrollTimer.current); } };
    window.addEventListener('wheel', mine, { passive: true });
    window.addEventListener('touchmove', mine, { passive: true });
    return () => { window.removeEventListener('wheel', mine); window.removeEventListener('touchmove', mine); };
  }, []);

  // Scroll spy to update active tab when scrolling manually
  useEffect(() => {
    if (project) return;

    const onScroll = () => {
      // a clicked tab stays lit while the page travels there; tracking resumes once the scroll has come to rest
      if (isAutoScrolling.current) {
        clearTimeout(autoScrollTimer.current);
        autoScrollTimer.current = setTimeout(() => arrive.current(), 250);
        return;
      }
      if (mode === 'portfolio') {
        setActiveTab('portfolio');
        return;
      }

      const sections = [
        { id: 'contact', el: document.getElementById('contact') },
        { id: 'about', el: document.getElementById('about') },
        { id: 'programs', el: document.getElementById('programs') },
        { id: 'portfolio', el: document.getElementById('portfolio') },
        { id: 'home', el: document.getElementById('home') },
      ];

      const threshold = window.innerHeight * 0.45;
      for (const s of sections) {
        if (!s.el) continue;
        const rect = s.el.getBoundingClientRect();
        if (rect.top <= threshold && rect.bottom > 0) {
          setActiveTab(s.id);
          return;
        }
      }
      setActiveTab('home');
    };

    syncTab.current = onScroll;
    let raf = 0;
    const onFrame = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; onScroll(); }); };
    window.addEventListener('scroll', onFrame, { passive: true });
    onScroll();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onFrame); };
  }, [mode, z, project]);

  // where the page has to be for the computer screen to fill the window
  const computerTop = () => {
    const el = document.getElementById('portfolio');
    return el ? ((el.getBoundingClientRect().top + window.scrollY) / z + 1065 - vh + 1300 + 20) * z : 0;
  };
  // opened from a project's own link: start on the computer screen, with that project open
  useLayoutEffect(() => { if (cameForProject) window.scrollTo({ top: computerTop(), behavior: 'instant' }); }, []);

  const scrollTo = useCallback((id) => {
    if (project) {
      setProject(null);
      requestAnimationFrame(() => {
        setTimeout(() => scrollTo(id), 60);
      });
      return;
    }

    setActiveTab(id);
    isAutoScrolling.current = true;
    clearTimeout(autoScrollTimer.current);
    autoScrollTimer.current = setTimeout(() => arrive.current(), 1000);
    const travel = (top) => { goal.current = { top, tries: 2 }; window.scrollTo({ top, behavior: 'smooth' }); };

    if (id === 'home') {
      travel(0);
    } else if (id === 'portfolio') {
      setComputerOn(true);
      travel(computerTop());
    } else {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        travel(top);
      }
    }
  }, [project, z, vh]);

  const openProject = useCallback((id) => {
    savedScroll.current = window.scrollY;
    setProject(id);
  }, []);

  const closeProject = () => {
    setProject(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScroll.current, behavior: 'auto' });
    });
  };

  if (project) {
    return (
      <Suspense fallback={null}>
        <ProjectPage
          id={project}
          onBack={closeProject}
          onServices={() => { closeProject(); setTimeout(() => scrollTo('programs'), 100); }}
          onContact={() => { closeProject(); setTimeout(() => scrollTo('contact'), 100); }}
        />
      </Suspense>
    );
  }

  const dark = mode === 'portfolio';

  return (
    <>
      <Tabs active={activeTab} onSelect={scrollTo} dark={dark} footerRef={footerRef} />
      <main>
        <HomePage
          on={computerOn}
          setOn={setComputerOn}
          onOpenProject={openProject}
          onMode={setMode}
          onGo={scrollTo}
          travelling={isAutoScrolling}
        />
      </main>
      <Footer ref={footerRef} />
    </>
  );
}

// Below 900px the scaled "desk" design gets too small to read, so phones and small tablets get their own
// flow layout (loaded on demand, so desktop visitors never download it).
const MobileSite = lazyPart(() => import('./mobile/MobileSite'));
const MOBILE_MQ = '(max-width: 899px)';

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_MQ).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const on = () => setMobile(mq.matches);
    mq.addEventListener ? mq.addEventListener('change', on) : mq.addListener(on);
    return () => (mq.removeEventListener ? mq.removeEventListener('change', on) : mq.removeListener(on));
  }, []);
  return mobile;
}

export default function App() {
  const mobile = useIsMobile();
  return (
    <>
      <ThemeCord className={mobile ? 'is-mobile' : ''} />
      <Terminal />
      {mobile ? (
        <Suspense fallback={null}>
          <MobileSite />
        </Suspense>
      ) : (
        <DesignProvider>
          <Shell />
        </DesignProvider>
      )}
    </>
  );
}
