import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className="bg-surface/10 backdrop-blur-xl font-body-lg text-body-lg fixed top-0 w-full z-50 bg-surface/5 shadow-[0_0_20px_rgba(173,198,255,0.1)] flex justify-between items-center px-container-margin h-20">
      <Link to="/" className="font-display-lg text-headline-lg-mobile md:text-[36px] tracking-wider text-primary hover:opacity-90 transition-opacity">
        ULTIMATE DRAFT
      </Link>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-6 mr-6">
          <Link 
            to="/" 
            className={`font-body-lg text-body-lg transition-colors hover:translate-y-[-2px] duration-200 ${
              currentPath === '/' || currentPath === '/home'
                ? 'text-primary font-bold border-b-2 border-primary pb-1'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/editor" 
            className={`font-body-lg text-body-lg transition-colors hover:translate-y-[-2px] duration-200 ${
              currentPath === '/editor'
                ? 'text-primary font-bold border-b-2 border-primary pb-1'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Editor
          </Link>
          <Link 
            to="/gallery" 
            className={`font-body-lg text-body-lg transition-colors hover:translate-y-[-2px] duration-200 ${
              currentPath === '/gallery'
                ? 'text-primary font-bold border-b-2 border-primary pb-1'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Gallery
          </Link>
        </div>
        
        <button className="bg-surface-variant/40 border border-outline-variant/20 text-on-surface-variant px-4 py-2 rounded hover:text-on-surface transition-colors text-sm font-semibold">
          2,500 Credits
        </button>
        
        <div className="flex gap-2">
          <button className="text-on-surface-variant hover:text-on-surface transition-colors scale-95 active:scale-90 transition-transform">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors scale-95 active:scale-90 transition-transform">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
        
        <img 
          alt="User avatar" 
          className="w-10 h-10 rounded-full object-cover border border-outline-variant/30 ml-2" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5RFlyUUSzptwtpB42h2s6JB797QtxraU0JAewx1KZi3Ub-cCZSnK3DgZMZCuUd_fJsBPRb-5SiL39BUGgz8geLCpz3wi4jBBsEN2FjVIMcZCrAF3jdr73TNQG-HKaJV8lBFFLUnt4u37PkoEUTqa3cENnCyZLnLOx9nVCKgh1lWMum9Ca5gfacfyH-V2jSknkoqrxaN7_zSFGokS__D-WETMuxKKhlEkNLdBR3WkV_NaEtvXi2cvh-y0yrM9kSNS51PRo94IBplTy"
        />
      </div>
    </nav>
  );
};

export default Navbar;
