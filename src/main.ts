import './styles/main.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { html } from './utils/dom';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Works } from './components/Works';
import { Testimonials } from './components/Testimonials';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

import { initSmoothScroll } from './behaviors/smoothScroll';
import { initCursor } from './behaviors/cursor';
import { initMagnetic } from './behaviors/magnetic';
import { initReveal } from './behaviors/reveal';
import { initNav } from './behaviors/nav';
import { initFaq } from './behaviors/faq';
import { initCounters } from './behaviors/counter';
import { initTilt } from './behaviors/tilt';
import { initHeroAnim } from './behaviors/heroAnim';
import { initScrollProgress } from './behaviors/scrollProgress';
import { initSplitLines } from './behaviors/splitLines';
import { playIntro } from './behaviors/intro';
import { initThemeToggle } from './behaviors/themeToggle';

gsap.registerPlugin(ScrollTrigger);

const root = document.getElementById('app');
if (!root) throw new Error('#app not found');

root.innerHTML = html`
  <div class="grain" aria-hidden="true"></div>
  ${Nav()}
  <main>
    ${Hero()}
    ${Marquee()}
    ${About()}
    ${Services()}
    ${Process()}
    ${Works()}
    ${Testimonials()}
    ${Faq()}
    ${Contact()}
  </main>
  ${Footer()}
`;

const start = () => {
  initSmoothScroll();
  initCursor();
  initMagnetic();
  initReveal();
  initNav();
  initFaq();
  initCounters();
  initTilt();
  initSplitLines();
  initScrollProgress();
  initHeroAnim();
  initThemeToggle();

  // Refresh ScrollTrigger after layout settles (fonts, images)
  requestAnimationFrame(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
};

playIntro(start);
