import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';

interface CardData {
  id: string;
  name: string;
  position: string;
  country: string;
  club: string;
  ovr: number;
  pac: number;
  sho: number;
  pas: number;
  dri: number;
  def: number;
  phy: number;
  theme: 'theme-default' | 'theme-toty' | 'theme-gold' | 'theme-icon';
  photoUrl: string;
  flagUrl: string;
  clubUrl: string;
  createdAt: string;
}

const CardEditor: React.FC = () => {
  // Form and Card States
  const [playerName, setPlayerName] = useState('M. SALAH');
  const [position, setPosition] = useState('RW');
  const [country, setCountry] = useState('Egypt');
  const [club, setClub] = useState('Liverpool');
  const [ovr, setOvr] = useState(95);
  
  const [attributes, setAttributes] = useState({
    pac: 90,
    sho: 92,
    pas: 88,
    dri: 94,
    def: 45,
    phy: 75,
  });

  const [theme, setTheme] = useState<'theme-default' | 'theme-toty' | 'theme-gold' | 'theme-icon'>('theme-default');
  
  // Image URL States (with initial placeholders)
  const [photoUrl, setPhotoUrl] = useState('https://lh3.googleusercontent.com/aida-public/AB6AXuDt2pU5vO1-L0H9_DyJssvZTyw9u1oOC4iIKDdZqaSjzdiVt79uipdEvKOhHFUtgDs3pVu25kUY2PrfcZocV6c79qWJsxPxw_XTVMrUFx67SsyuRbxgKKbBD4sJlMwZtZEMTdgEHl6TTwkzWzmfkoRAHgvD0yv7b5W_efAi1jQV8hZrxoTtbJOz7W_lltkj1eRpQckV5Qgwb9IF2v0iX1KHUYNWCc5wkok8AurrIi5ty8NqO5t7s3lQhUL0DylGKixL-Z0jlNcVF0tJ');
  const [flagUrl, setFlagUrl] = useState('https://lh3.googleusercontent.com/aida-public/AB6AXuAj1JG1bjGpw7tq6-MBLTJOejdGr4bDMAEqmY-cK_L8tTDp9UUvWMec86HpCcU_vUGUMBH3FZ0xtrQY9otazKZUD1t3hrYcMI8Htf1mD1GxjE8mZrKe45yeCJc6o3m0wZidBj7yaDjkYklxE9uQehsgY_Dxr-Od0OH11wnegCurtVd0T6LMi_fnc5wqxSGdI185qnbe9Ftj73nDhZwiluRQ-t9iRuqxPwqydEfzh5ERfY_LBE4NRO-E0OZ73-DIDS0Nmv2jYLBLxj8m');
  const [clubUrl, setClubUrl] = useState('https://lh3.googleusercontent.com/aida-public/AB6AXuDGmvRB9nSvhDrv_21VNzJ6lIBOvRRhZpEp3CsEiAvBEq_-hmfXSLP0teMrixsDUxKKgdL1ZhODAWlENfB3GYzf25pVQJqwShD1Q49cZAxLNc_NJdNYhJamQVFavSS3iZCxlVqn9xfD4QAyT_Eqv1etUyM2zmNHA99PFiIxI1NbmnZQpTBNeeFmau1ZYFwnG59tWfOX3lVTEcZIMCV1fvp7KFmqJA8Y-JCGULLc186orD-ybxXK7KPj_652Nglq8a_yeXkKszYsY7wx');

  // Drag and Drop State
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  // Card Tilt State
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.5s ease',
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const flagInputRef = useRef<HTMLInputElement | null>(null);
  const clubInputRef = useRef<HTMLInputElement | null>(null);

  // Check local storage for any card editing request
  useEffect(() => {
    const editDataStr = localStorage.getItem('edit_card_data');
    if (editDataStr) {
      try {
        const data: CardData = JSON.parse(editDataStr);
        setPlayerName(data.name);
        setPosition(data.position);
        setCountry(data.country);
        setClub(data.club);
        setOvr(data.ovr);
        setAttributes({
          pac: data.pac,
          sho: data.sho,
          pas: data.pas,
          dri: data.dri,
          def: data.def,
          phy: data.phy,
        });
        setTheme(data.theme);
        setPhotoUrl(data.photoUrl);
        setFlagUrl(data.flagUrl);
        setClubUrl(data.clubUrl);
        
        // Remove temporary data after loading
        localStorage.removeItem('edit_card_data');
        setSuccessMessage('Loaded project successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        console.error('Error loading editing data', err);
      }
    }
  }, []);

  // Sync range slider stats with display values
  const handleStatChange = (stat: keyof typeof attributes, val: number) => {
    if (val < 40 || val > 99 || isNaN(val)) {
      setValidationError('Rating values must be between 40 and 99.');
      return;
    }
    setValidationError('');
    setAttributes(prev => ({
      ...prev,
      [stat]: val,
    }));
  };

  const handleOvrChange = (val: number) => {
    if (val < 40 || val > 99 || isNaN(val)) {
      setValidationError('Overall rating must be between 40 and 99.');
      return;
    }
    setValidationError('');
    setOvr(val);
  };

  // Auto-calculate OVR based on attributes average
  const calculateAutoOvr = () => {
    const values = Object.values(attributes);
    const avg = Math.round(values.reduce((sum, current) => sum + current, 0) / values.length);
    setOvr(avg);
    setSuccessMessage('OVR calculated successfully!');
    setTimeout(() => setSuccessMessage(''), 2000);
  };

  // Randomize stats
  const randomizeStats = () => {
    const newStats = {
      pac: Math.floor(Math.random() * (99 - 40 + 1)) + 40,
      sho: Math.floor(Math.random() * (99 - 40 + 1)) + 40,
      pas: Math.floor(Math.random() * (99 - 40 + 1)) + 40,
      dri: Math.floor(Math.random() * (99 - 40 + 1)) + 40,
      def: Math.floor(Math.random() * (99 - 40 + 1)) + 40,
      phy: Math.floor(Math.random() * (99 - 40 + 1)) + 40,
    };
    setAttributes(newStats);
    setSuccessMessage('Attributes randomized!');
    setTimeout(() => setSuccessMessage(''), 2000);
  };

  // Handle Photo File Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setValidationError('File size exceeds the 5MB limit.');
        return;
      }
      setValidationError('');
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
    }
  };

  // Handle Drag & Drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setValidationError('File size exceeds the 5MB limit.');
        return;
      }
      setValidationError('');
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
    }
  };

  // Generic Flag/Club Badge Uploads
  const handleFlagUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFlagUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleClubUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setClubUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Download card as PNG
  const downloadPng = async () => {
    const cardEl = document.getElementById('preview-card');
    if (!cardEl) return;
    setSuccessMessage('Generating PNG...');
    try {
      const canvas = await html2canvas(cardEl, {
        useCORS: true,
        scale: 2,
        backgroundColor: null,
        logging: false,
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${playerName.replace(/\s+/g, '_')}_card.png`;
      link.href = dataUrl;
      link.click();
      setSuccessMessage('Card downloaded successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setValidationError('Failed to generate PNG image.');
    }
  };

  // Save project to LocalStorage
  const saveProject = () => {
    if (!playerName.trim()) {
      setValidationError('Player name cannot be empty.');
      return;
    }
    setValidationError('');

    const newProject: CardData = {
      id: Date.now().toString(),
      name: playerName,
      position,
      country,
      club,
      ovr,
      pac: attributes.pac,
      sho: attributes.sho,
      pas: attributes.pas,
      dri: attributes.dri,
      def: attributes.def,
      phy: attributes.phy,
      theme,
      photoUrl,
      flagUrl,
      clubUrl,
      createdAt: new Date().toLocaleDateString(),
    };

    const existingStr = localStorage.getItem('saved_cards');
    let savedCards: CardData[] = [];
    if (existingStr) {
      try {
        savedCards = JSON.parse(existingStr);
      } catch (e) {
        console.error(e);
      }
    }
    savedCards.unshift(newProject);
    localStorage.setItem('saved_cards', JSON.stringify(savedCards));
    
    setSuccessMessage('Project saved successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Mouse tilt handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10deg
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'none',
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease',
    });
  };

  return (
    <div className="flex-grow flex flex-col md:flex-row gap-gutter p-container-margin md:p-gutter lg:p-container-margin h-[calc(100vh-5rem)] overflow-hidden pt-24">
      {/* Left Column: Form Editor */}
      <div className="flex-1 overflow-y-auto pr-4 space-y-stack-lg pb-20 scrollbar-thin">
        <div className="flex justify-between items-center">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">CARD EDITOR</h1>
          <div className="text-right">
            {validationError && <p className="text-error text-sm font-semibold">{validationError}</p>}
            {successMessage && <p className="text-tertiary text-sm font-semibold">{successMessage}</p>}
          </div>
        </div>

        {/* Themes Selection */}
        <div className="space-y-2">
          <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase">Card Rarity Theme</label>
          <div className="flex flex-wrap gap-3">
            <button 
              className={`px-4 py-2 rounded-full border text-label-sm font-label-sm transition-colors cursor-pointer ${
                theme === 'theme-default' ? 'bg-primary/20 border-primary text-primary' : 'border-outline-variant text-on-surface-variant hover:bg-surface-variant'
              }`}
              onClick={() => setTheme('theme-default')}
            >
              Default
            </button>
            <button 
              className={`px-4 py-2 rounded-full border text-label-sm font-label-sm transition-colors cursor-pointer ${
                theme === 'theme-toty' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'border-blue-500/50 text-blue-400 hover:bg-blue-900/30'
              }`}
              onClick={() => setTheme('theme-toty')}
            >
              TOTY
            </button>
            <button 
              className={`px-4 py-2 rounded-full border text-label-sm font-label-sm transition-colors cursor-pointer ${
                theme === 'theme-gold' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400' : 'border-yellow-500/50 text-yellow-400 hover:bg-yellow-900/30'
              }`}
              onClick={() => setTheme('theme-gold')}
            >
              Gold
            </button>
            <button 
              className={`px-4 py-2 rounded-full border text-label-sm font-label-sm transition-colors cursor-pointer ${
                theme === 'theme-icon' ? 'bg-white/20 border-white text-white' : 'border-gray-400/50 text-gray-300 hover:bg-gray-800/50'
              }`}
              onClick={() => setTheme('theme-icon')}
            >
              Icon
            </button>
          </div>
        </div>

        {/* Photo Upload Area */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Main Photo Dropzone */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`sm:col-span-2 border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center bg-surface-container-low/50 hover:bg-surface-container-low transition-colors cursor-pointer group ${
              isDragging ? 'border-tertiary bg-surface-container-low' : 'border-outline-variant/50 hover:border-tertiary/50'
            }`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/png, image/jpeg, image/webp" 
              onChange={handlePhotoUpload}
            />
            <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-tertiary transition-colors mb-2">
              cloud_upload
            </span>
            <p className="font-title-md text-title-md text-on-surface text-center">Drag &amp; Drop Player Photo</p>
            <p className="font-label-sm text-label-sm text-on-surface-variant text-center mt-1">Accepts PNG, JPG, WEBP (Max 5MB)</p>
          </div>

          {/* Quick Custom Graphics Uploads */}
          <div className="flex flex-col gap-2 justify-center bg-surface-container/30 p-4 rounded-xl border border-outline-variant/20">
            <div>
              <label className="block font-label-sm text-[11px] text-on-surface-variant mb-1 uppercase">Custom Flag</label>
              <button 
                onClick={() => flagInputRef.current?.click()}
                className="w-full bg-surface-dim hover:bg-surface-variant border border-outline-variant/30 rounded-lg py-2 text-xs font-semibold hover:border-tertiary transition-colors cursor-pointer"
              >
                Upload Flag
              </button>
              <input 
                type="file" 
                ref={flagInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFlagUpload}
              />
            </div>
            <div>
              <label className="block font-label-sm text-[11px] text-on-surface-variant mb-1 uppercase">Custom Badge</label>
              <button 
                onClick={() => clubInputRef.current?.click()}
                className="w-full bg-surface-dim hover:bg-surface-variant border border-outline-variant/30 rounded-lg py-2 text-xs font-semibold hover:border-tertiary transition-colors cursor-pointer"
              >
                Upload Crest
              </button>
              <input 
                type="file" 
                ref={clubInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleClubUpload}
              />
            </div>
          </div>
        </div>

        {/* Basic Info Form */}
        <div className="space-y-stack-md bg-surface-container/30 p-6 rounded-xl border border-outline-variant/20 backdrop-blur-sm">
          <h2 className="font-title-md text-title-md text-primary mb-4 border-b border-outline-variant/20 pb-2">Player Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Player Name</label>
              <input 
                className="w-full bg-surface-dim border border-outline-variant/30 rounded-lg px-4 py-2 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all font-body-lg text-body-lg placeholder:text-on-surface-variant/50" 
                placeholder="e.g. M. SALAH" 
                type="text" 
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
              />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Position</label>
              <select 
                className="w-full bg-surface-dim border border-outline-variant/30 rounded-lg px-4 py-2 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all font-body-lg text-body-lg cursor-pointer"
                value={position}
                onChange={e => setPosition(e.target.value)}
              >
                <option>ST</option>
                <option>CF</option>
                <option>LW</option>
                <option>RW</option>
                <option>CAM</option>
                <option>CM</option>
                <option>CDM</option>
                <option>LB</option>
                <option>RB</option>
                <option>CB</option>
                <option>GK</option>
              </select>
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Country</label>
              <input 
                className="w-full bg-surface-dim border border-outline-variant/30 rounded-lg px-4 py-2 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all font-body-lg text-body-lg" 
                placeholder="e.g. Egypt" 
                type="text"
                value={country}
                onChange={e => setCountry(e.target.value)}
              />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Club</label>
              <input 
                className="w-full bg-surface-dim border border-outline-variant/30 rounded-lg px-4 py-2 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary/50 transition-all font-body-lg text-body-lg" 
                placeholder="e.g. Liverpool" 
                type="text"
                value={club}
                onChange={e => setClub(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Overall Rating Slider */}
        <div className="bg-surface-container/30 p-6 rounded-xl border border-outline-variant/20 backdrop-blur-sm flex items-center justify-between gap-6">
          <div className="flex-1">
            <label className="block font-title-md text-title-md text-secondary mb-2">Overall Rating (OVR)</label>
            <input 
              className="w-full cursor-pointer" 
              max="99" 
              min="40" 
              type="range" 
              value={ovr}
              onChange={e => handleOvrChange(parseInt(e.target.value))}
            />
          </div>
          <div className="w-16 h-16 rounded-lg bg-surface-dim border-2 border-secondary flex items-center justify-center shadow-[0_0_15px_rgba(221,183,255,0.2)]">
            <span className="font-display-lg text-4xl text-secondary">{ovr}</span>
          </div>
        </div>

        {/* Interactive Stats Grid */}
        <div className="space-y-stack-md bg-surface-container/30 p-6 rounded-xl border border-outline-variant/20 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-4 border-b border-outline-variant/20 pb-2">
            <h2 className="font-title-md text-title-md text-primary">Attributes</h2>
            <div className="flex gap-2">
              <button 
                onClick={calculateAutoOvr}
                className="text-secondary hover:text-background hover:bg-secondary border border-secondary px-3 py-1 rounded-md font-label-sm text-label-sm transition-all flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">calculate</span> Auto OVR
              </button>
              <button 
                onClick={randomizeStats}
                className="text-tertiary hover:text-background hover:bg-tertiary border border-tertiary px-3 py-1 rounded-md font-label-sm text-label-sm transition-all flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">shuffle</span> Randomize
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {(Object.keys(attributes) as Array<keyof typeof attributes>).map((stat) => (
              <div className="flex items-center gap-4" key={stat}>
                <span className="w-10 font-label-sm text-label-sm text-on-surface-variant uppercase">{stat}</span>
                <input 
                  className="flex-1 cursor-pointer" 
                  max="99" 
                  min="40" 
                  type="range" 
                  value={attributes[stat]}
                  onChange={e => handleStatChange(stat, parseInt(e.target.value))}
                />
                <span className="w-8 font-label-sm text-label-sm text-on-surface text-right">{attributes[stat]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Live Preview & Actions */}
      <div className="w-full md:w-[400px] lg:w-[460px] flex flex-col items-center justify-center bg-surface-container-lowest/50 rounded-2xl border border-outline-variant/10 relative p-4 h-full">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        </div>
        
        {/* Live Card Preview */}
        <div 
          className="player-card-container w-[280px] h-[420px] relative z-10 cursor-pointer"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div 
            id="preview-card"
            style={tiltStyle}
            className={`player-card ${theme} w-full h-full rounded-[24px] border-2 relative overflow-hidden flex flex-col p-6 backdrop-blur-xl shadow-2xl`}
          >
            {/* Holographic effect */}
            <div className="holographic-shine"></div>

            {/* Card Background Texture */}
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" 
              style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAxZpJ_tZWVYd0XB_Q8iIrUQv4cQ2wi9jQosXTcoUbPY_op1CY6wVXy82sWGTJfLkhxf57Hfu82ganWwoKAoMS0Kd12xC_GaT4L97VE4-U3QPEU8n4DRpbQdhwxmbAL8__ICn-zDgtCy79cMwUr58f3vaudKnDyxb1828bJMLw1WL05DInQXN9SFx6-FXt-myNdyjt8Ia3qh8N_Sd8-AisqpqxowrSB-kvASLYIKAR-YubkKe9DCoNRAtfinjrd2KMu3zpn7PbpGQt2')` }}
            ></div>

            {/* Top Section: Stats & Photo */}
            <div className="flex justify-between items-start z-10">
              <div className="flex flex-col items-center">
                <span className="font-display-lg text-[64px] text-primary leading-none">{ovr}</span>
                <span className="font-body-lg text-lg text-on-surface-variant -mt-2 uppercase">{position}</span>
                <div className="mt-4 space-y-2">
                  <img 
                    className="w-8 h-5 object-cover rounded shadow-sm mx-auto" 
                    alt={country} 
                    src={flagUrl}
                  />
                  <img 
                    className="w-8 h-8 object-contain mx-auto" 
                    alt={club} 
                    src={clubUrl}
                  />
                </div>
              </div>
              <div className="relative w-36 h-36">
                <img 
                  className="w-full h-full object-cover object-top drop-shadow-2xl z-10 relative" 
                  alt={playerName} 
                  src={photoUrl}
                />
              </div>
            </div>

            {/* Middle Section: Name */}
            <div className="mt-auto z-10 border-b border-primary/20 pb-2 mb-2">
              <h2 className="font-display-lg text-headline-lg-mobile text-on-surface text-center tracking-widest uppercase truncate">
                {playerName || 'PLAYER'}
              </h2>
            </div>

            {/* Bottom Section: Stats Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 z-10 px-2">
              <div className="flex justify-between items-center">
                <span className="font-label-sm text-label-sm text-on-surface">{attributes.pac}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">PAC</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-sm text-label-sm text-on-surface">{attributes.dri}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">DRI</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-sm text-label-sm text-on-surface">{attributes.sho}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">SHO</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-sm text-label-sm text-on-surface">{attributes.def}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">DEF</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-sm text-label-sm text-on-surface">{attributes.pas}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">PAS</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-sm text-label-sm text-on-surface">{attributes.phy}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">PHY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex gap-4 w-full px-8 relative z-20">
          <button 
            onClick={downloadPng}
            className="flex-1 bg-tertiary text-background font-title-md text-sm py-3 rounded-lg hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(47,217,244,0.4)] transition-all flex justify-center items-center gap-2 cursor-pointer font-bold"
          >
            <span className="material-symbols-outlined text-lg">download</span> Download PNG
          </button>
          <button 
            onClick={saveProject}
            className="flex-1 bg-surface-dim border border-outline-variant/50 text-on-surface font-title-md text-sm py-3 rounded-lg hover:border-tertiary hover:text-tertiary transition-all flex justify-center items-center gap-2 cursor-pointer font-bold"
          >
            <span className="material-symbols-outlined text-lg">save</span> Save Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardEditor;
