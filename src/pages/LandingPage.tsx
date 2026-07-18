import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', resize);
    resize();

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
    }> = [];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.5,
      });
    }

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(173, 198, 255, ${p.alpha})`; // Primary color
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="flex-grow flex flex-col items-center justify-center pt-20 px-container-margin relative min-h-[calc(100vh-100px)] overflow-hidden">
      {/* Particle Canvas */}
      <canvas ref={particleCanvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Hero Section */}
      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center gap-stack-lg mt-20">
        <div className="glass-panel p-card-padding rounded-xl inline-block mb-4 shadow-2xl">
          <span className="font-label-sm text-label-sm text-tertiary tracking-widest uppercase">
            Next Gen Player Cards
          </span>
        </div>
        <h1 className="font-display-lg text-headline-lg-mobile md:text-[96px] md:leading-[96px] text-primary text-glow drop-shadow-lg uppercase">
          Create Your Ultimate<br />Football Card
        </h1>
        <p className="font-body-lg text-title-md text-on-surface-variant max-w-2xl">
          Upload your photo and generate a professional football player card in seconds. Powered by advanced AI for elite gaming aesthetics.
        </p>
        <div className="flex flex-col sm:flex-row gap-stack-md mt-8 z-30">
          <button 
            onClick={() => navigate('/editor')}
            className="bg-tertiary text-on-tertiary font-title-md text-title-md px-8 py-4 rounded-lg flex items-center justify-center gap-2 hover:translate-y-[-4px] transition-all duration-200 shadow-[0_0_20px_rgba(47,217,244,0.4)] cursor-pointer"
          >
            Generate Card
            <span className="material-symbols-outlined">bolt</span>
          </button>
          <button 
            onClick={() => navigate('/gallery')}
            className="glass-panel text-on-surface font-title-md text-title-md px-8 py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-variant/50 hover:translate-y-[-4px] transition-all duration-200 glow-shadow border border-outline/30 cursor-pointer"
          >
            View Gallery
            <span className="material-symbols-outlined">grid_view</span>
          </button>
        </div>
      </div>

      {/* Decorative Card Preview */}
      <div className="relative z-10 mt-20 mb-20 player-card-container">
        <div className="player-card theme-default w-64 h-96 rounded-xl border border-primary/30 shadow-[0_0_40px_rgba(173,198,255,0.2)] transform hover:rotate-y-0 transition-transform duration-500 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
          <div className="holographic-shine"></div>
          
          {/* Mock Card Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="font-display-lg text-5xl text-primary">99</div>
              <div className="text-right">
                <div className="font-label-sm text-label-sm text-on-surface">ST</div>
                <img 
                  className="w-6 h-6 mt-1 object-contain mx-auto" 
                  alt="Club crest" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjFXSPda7rf2Mb_XmWPvopsokimJToFdUc3mawuLuIIz5hqztWZla-LmT--1DAoMFO_WCU3BNvR8p0lu3QJUS7VPxL_leYMXcZE9zWz6TmKc0pSRYfG4MGEk7e4-ocPo-A3c2qIhcvUfPk_J_4eWbDKtBTCAzI6fN2d3pAt6VDIzDbFaCCYupWlvrSbcB_YriL_Z3rdCsuxN5QrG7KdHId71vBC5leNc9fze9u8s2mMPs2rYVHAgXUxPVLTGfXf9SJfp52HcTfwHZb"
                />
              </div>
            </div>
            
            <div className="h-40 w-full mb-4 relative overflow-hidden rounded-lg">
              <img 
                className="w-full h-full object-cover object-top" 
                alt="Mock Player" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhGi7ygVryrYKCGSLrANNtSnjstFJYG0612I7ij1neeW_5isRmI0Rs-88OUtCbqVVZaJ70mcbQ5-BgN6MSRuklBCyDibtH_1H_VVPiEgno5d39OVr3GHzdns0Up00TMWrFe8oUJd-hxuCT8nBbQWpr_rJ5nG3FA-uoWkkhEFV2y5kPppY8xNIsyluarxWMXTMWvKtAcSfWS-mnfci6qSAX0FhR7_G8avhl6FzpBSUF6REdbLpMQ9wO6P1qno97Ncj-pClv5PEcrOiT"
              />
            </div>
            
            <div className="font-display-lg text-3xl text-primary text-center tracking-wider uppercase">
              PLAYER
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
