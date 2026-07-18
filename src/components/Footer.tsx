import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-dim font-label-sm text-label-sm w-full py-8 mt-auto border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center px-container-margin gap-4 z-20 relative">
      <div className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-surface-tint">
        ULTIMATE DRAFT
      </div>
      <div className="text-on-surface-variant text-sm">
        © 2026 ULTIMATE DRAFT. Made for Fans.
      </div>
      <div className="flex gap-4 text-sm">
        <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#terms">Terms</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#privacy">Privacy</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#discord">Discord</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#support">Support</a>
      </div>
    </footer>
  );
};

export default Footer;
