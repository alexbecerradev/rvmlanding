import { defineConfig, presetWind4, transformerDirectives } from 'unocss'

export default defineConfig({
  presets: [
    presetWind4(),
  ],
  transformers: [
    transformerDirectives(),
  ],
  theme: {
    colors: {
      red: {
        DEFAULT: '#E50914',
        dim: '#b0070f',
        glow: 'rgba(229, 9, 20, 0.5)',
        'glow-sm': 'rgba(229, 9, 20, 0.2)',
      },
      bg: {
        DEFAULT: '#0a0a0a',
        panel: '#111111',
        card: '#0e0e0e',
      },
      border: {
        DEFAULT: 'rgba(229, 9, 20, 0.25)',
        dim: 'rgba(255, 255, 255, 0.06)',
      },
      text: {
        main: '#f0f0f0',
        muted: '#888',
        label: '#E50914',
      },
    },
    fontFamily: {
      orbitron: ['Orbitron', 'sans-serif'],
      rajdhani: ['Rajdhani', 'sans-serif'],
      inter: ['Inter', 'sans-serif'],
    },
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    animation: {
      keyframes: {
        'grid-move': '{0%{background-position:0 0}100%{background-position:60px 60px}}',
      },
      durations: {
        'grid-move': '20s',
      },
      timingFns: {
        'grid-move': 'linear',
      },
      counts: {
        'grid-move': 'infinite',
      },
    },
  },
  shortcuts: {
    'section-container': 'w-full max-w-7xl mx-auto px-6 lg:px-12',
    'text-glow': 'text-shadow-[0_0_20px_rgba(229,9,20,0.5),0_0_60px_rgba(229,9,20,0.2)]',
    'btn-primary': 'inline-flex items-center gap-2 px-8 py-3 bg-red text-white font-bold text-sm tracking-widest uppercase border-none cursor-pointer clip-path-btn transition-all duration-300 hover:shadow-glow hover:-translate-y-0.5 no-underline font-rajdhani',
    'btn-ghost': 'inline-flex items-center gap-2 px-8 py-3 bg-transparent text-text-main font-bold text-sm tracking-widest uppercase border border-white/25 cursor-pointer clip-path-btn transition-all duration-300 hover:border-red hover:shadow-glow-sm hover:-translate-y-0.5 no-underline font-rajdhani',
    'section-label': 'font-rajdhani text-xs font-semibold tracking-widest uppercase text-red flex items-center gap-3',
    'clip-path-btn': 'clip-path-polygon-btn',
    'card-glow': 'border border-border transition-all duration-300 hover:border-red hover:shadow-[0_0_20px_rgba(229,9,20,0.2),inset_0_0_30px_rgba(229,9,20,0.04)]',
    'hud-sep': 'h-px bg-gradient-to-r from-transparent via-red to-transparent opacity-40',
    'bg-grid': 'bg-bg bg-grid-pattern animate-grid-move',
    'shadow-glow': 'shadow-[0_0_24px_rgba(229,9,20,0.5),0_0_48px_rgba(229,9,20,0.2)]',
    'shadow-glow-sm': 'shadow-[0_0_16px_rgba(229,9,20,0.2)]',
    'fade-in-up': 'opacity-0 translate-y-10 transition-all duration-700',
    'fade-in-up-visible': 'opacity-100 translate-y-0',
    'clip-path-polygon-btn': '[clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]',
    'bg-grid-pattern': '[background-image:linear-gradient(rgba(229,9,20,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(229,9,20,0.04)_1px,transparent_1px)] [background-size:60px_60px]',
  },
  rules: [
    ['scan-line', {
      position: 'absolute',
      left: '0',
      right: '0',
      height: '2px',
      background: 'linear-gradient(90deg, transparent, rgba(229, 9, 20, 0.6), transparent)',
      animation: 'scanLine 4s ease-in-out infinite',
      'pointer-events': 'none',
      'z-index': '1',
    }],
  ],
  preflights: [
    {
      getCSS: ({ theme }) => `
        :root {
          --red: #E50914;
          --red-dim: #b0070f;
          --red-glow: rgba(229, 9, 20, 0.5);
          --red-glow-sm: rgba(229, 9, 20, 0.2);
          --bg: #0a0a0a;
          --bg-panel: #111111;
          --bg-card: #0e0e0e;
          --border: rgba(229, 9, 20, 0.25);
          --border-dim: rgba(255, 255, 255, 0.06);
          --text-main: #f0f0f0;
          --text-muted: #888;
          --text-label: #E50914;
        }
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html {
          scroll-behavior: smooth;
          background: var(--bg);
          color: var(--text-main);
        }
        body {
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          overflow-x: hidden;
          position: relative;
        }
        body::after {
          content: '';
          pointer-events: none;
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.03) 2px, rgba(0, 0, 0, 0.03) 4px);
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: var(--bg);
        }
        ::-webkit-scrollbar-thumb {
          background: var(--red-dim);
          border-radius: 3px;
        }
        @keyframes scanLine {
          0% { top: 0%; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
        .animate-grid-move {
          animation: gridMove 20s linear infinite;
        }
        .font-orbitron { font-family: 'Orbitron', sans-serif; }
        .font-rajdhani { font-family: 'Rajdhani', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
        .hero-title {
          font-family: 'Orbitron', sans-serif;
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.01em;
        }
        .section-label::before {
          content: '';
          width: 24px;
          height: 1px;
          background: var(--red);
          flex-shrink: 0;
        }
        .section-label::after {
          content: '';
          width: 8px;
          height: 8px;
          background: var(--red);
          clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
          flex-shrink: 0;
        }
        .model-card {
          background: var(--bg-card);
          border: 1px solid var(--border-dim);
          overflow: hidden;
          transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
          border-radius: 4px;
        }
        .model-card:hover {
          transform: translateY(-8px);
          border-color: var(--red);
          box-shadow: 0 20px 60px rgba(229, 9, 20, 0.15);
        }
        .model-card .card-img { overflow: hidden; }
        .model-card:hover .card-img img { transform: scale(1.05); }
        .model-card .card-img img { transition: transform 0.5s ease; }
        .feature-card {
          background: var(--bg-panel);
          border: 1px solid var(--border-dim);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 40px;
          height: 2px;
          background: var(--red);
          transition: width 0.4s ease;
        }
        .feature-card:hover::before { width: 100%; }
        .feature-card:hover {
          border-color: var(--border);
          box-shadow: 0 0 30px rgba(229, 9, 20, 0.08);
        }
        .wa-float {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1000;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #25D366;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-decoration: none;
        }
        .wa-float:hover {
          transform: scale(1.12) translateY(-4px);
          box-shadow: 0 8px 32px rgba(37, 211, 102, 0.6);
        }
        .wa-float::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid rgba(37, 211, 102, 0.5);
          animation: waPulse 2s ease-out infinite;
        }
        @keyframes waPulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        .fade-in-up {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .fade-in-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .fade-in {
          opacity: 0;
          transition: opacity 0.7s ease;
        }
        .fade-in.visible {
          opacity: 1;
        }
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease;
        }
        .navbar.transparent { background: transparent; }
        .navbar.solid {
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(12px);
          box-shadow: 0 1px 0 var(--border);
        }
        .hud-corner { position: relative; }
        .hud-corner::before, .hud-corner::after {
          content: '';
          position: absolute;
          width: 16px;
          height: 16px;
          border-color: var(--red);
          border-style: solid;
        }
        .hud-corner::before {
          top: 0;
          left: 0;
          border-width: 2px 0 0 2px;
        }
        .hud-corner::after {
          bottom: 0;
          right: 0;
          border-width: 0 2px 2px 0;
        }
      `,
    },
  ],
})