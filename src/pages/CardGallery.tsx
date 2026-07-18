import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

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

const INITIAL_MOCK_CARDS: CardData[] = [
  {
    id: 'mock-1',
    name: 'J. DOE',
    position: 'ST',
    country: 'United States',
    club: 'New York FC',
    ovr: 99,
    pac: 99,
    sho: 98,
    pas: 90,
    dri: 97,
    def: 40,
    phy: 85,
    theme: 'theme-toty',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdzYn3hTcYzoXZl1o74FOb600hy3pS113_75KuSNEkH0uupKqMcAAHDOsv3qnzA4HjwR0m4smGSIiNT3b_0C_gtNyTpklHWCBK3QKn4nM1so9bzw9DEh0JuC5A6e5dFtemsod8SFqUxTE14gduVhgXZ1xkrLqOtKRjOFGL678SNeoZ4UGsY2efPzbmQLDCX5Hax_P_SqSjf7vChAjm9aWnerjDcK0Z-4RbRgBEPZ265LcZLiaDblplId6LmfnN8K7Vajq2t9rX8Aau',
    flagUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAj1JG1bjGpw7tq6-MBLTJOejdGr4bDMAEqmY-cK_L8tTDp9UUvWMec86HpCcU_vUGUMBH3FZ0xtrQY9otazKZUD1t3hrYcMI8Htf1mD1GxjE8mZrKe45yeCJc6o3m0wZidBj7yaDjkYklxE9uQehsgY_Dxr-Od0OH11wnegCurtVd0T6LMi_fnc5wqxSGdI185qnbe9Ftj73nDhZwiluRQ-t9iRuqxPwqydEfzh5ERfY_LBE4NRO-E0OZ73-DIDS0Nmv2jYLBLxj8m',
    clubUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGmvRB9nSvhDrv_21VNzJ6lIBOvRRhZpEp3CsEiAvBEq_-hmfXSLP0teMrixsDUxKKgdL1ZhODAWlENfB3GYzf25pVQJqwShD1Q49cZAxLNc_NJdNYhJamQVFavSS3iZCxlVqn9xfD4QAyT_Eqv1etUyM2zmNHA99PFiIxI1NbmnZQpTBNeeFmau1ZYFwnG59tWfOX3lVTEcZIMCV1fvp7KFmqJA8Y-JCGULLc186orD-ybxXK7KPj_652Nglq8a_yeXkKszYsY7wx',
    createdAt: '07/15/2026',
  },
  {
    id: 'mock-2',
    name: 'M. LEGEND',
    position: 'CM',
    country: 'Brazil',
    club: 'Rio FC',
    ovr: 96,
    pac: 88,
    sho: 91,
    pas: 96,
    dri: 95,
    def: 70,
    phy: 80,
    theme: 'theme-gold',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-0GZFpYSufSAHq94g5sWVYM0guwdZHHSVl13gkS1P6zNgNpXM1wbHRwK7jQa2xyVUEGYMpAAKRufOVD19e8DZcgxXJraIsTLHBfo2Ht1aoqJOb5KUV0G1QBGBdf8X8__bo8SB1HMtBLoKtD5mlJM3hyr6gfjGBdPXWoEIxF-oQnYLsDg-wnlXX-XmzZT2LAbHiv0L9KO_URHA3hWMD1A5gCxjAe57TfGaQU3_xZSA_qfG5LGo7XhdvNw1-Ow9Vi2rS3wzReaJKLuj',
    flagUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAj1JG1bjGpw7tq6-MBLTJOejdGr4bDMAEqmY-cK_L8tTDp9UUvWMec86HpCcU_vUGUMBH3FZ0xtrQY9otazKZUD1t3hrYcMI8Htf1mD1GxjE8mZrKe45yeCJc6o3m0wZidBj7yaDjkYklxE9uQehsgY_Dxr-Od0OH11wnegCurtVd0T6LMi_fnc5wqxSGdI185qnbe9Ftj73nDhZwiluRQ-t9iRuqxPwqydEfzh5ERfY_LBE4NRO-E0OZ73-DIDS0Nmv2jYLBLxj8m',
    clubUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGmvRB9nSvhDrv_21VNzJ6lIBOvRRhZpEp3CsEiAvBEq_-hmfXSLP0teMrixsDUxKKgdL1ZhODAWlENfB3GYzf25pVQJqwShD1Q49cZAxLNc_NJdNYhJamQVFavSS3iZCxlVqn9xfD4QAyT_Eqv1etUyM2zmNHA99PFiIxI1NbmnZQpTBNeeFmau1ZYFwnG59tWfOX3lVTEcZIMCV1fvp7KFmqJA8Y-JCGULLc186orD-ybxXK7KPj_652Nglq8a_yeXkKszYsY7wx',
    createdAt: '07/16/2026',
  },
  {
    id: 'mock-3',
    name: 'S. SMITH',
    position: 'CB',
    country: 'England',
    club: 'London FC',
    ovr: 88,
    pac: 78,
    sho: 50,
    pas: 72,
    dri: 74,
    def: 90,
    phy: 88,
    theme: 'theme-icon',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5qXOEMsbtUUKDRZUQ_Pn0I5mf-UYJJW6A9Dhhv_N2UkNaBVvKr3nhzjH63pJ6v4MQ_etgSlfci1RT_EcFSkvnym45kgVcYrO23DUb49BVgvJBaOYa4id4vjMgADP1Jo5NHVItG10eoYlnOOHc8joFwYGOnDmDGZ4-i81gBux5Lj2pmAURFTE39bLkv1jt4W0h_1h3_0n1uqM3hbeFCv3_j6DpCuVauAxU0-oP8lLsAsF7F26RtmRMnFDF11JlII8CXd7Fhrci8mBh',
    flagUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAj1JG1bjGpw7tq6-MBLTJOejdGr4bDMAEqmY-cK_L8tTDp9UUvWMec86HpCcU_vUGUMBH3FZ0xtrQY9otazKZUD1t3hrYcMI8Htf1mD1GxjE8mZrKe45yeCJc6o3m0wZidBj7yaDjkYklxE9uQehsgY_Dxr-Od0OH11wnegCurtVd0T6LMi_fnc5wqxSGdI185qnbe9Ftj73nDhZwiluRQ-t9iRuqxPwqydEfzh5ERfY_LBE4NRO-E0OZ73-DIDS0Nmv2jYLBLxj8m',
    clubUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGmvRB9nSvhDrv_21VNzJ6lIBOvRRhZpEp3CsEiAvBEq_-hmfXSLP0teMrixsDUxKKgdL1ZhODAWlENfB3GYzf25pVQJqwShD1Q49cZAxLNc_NJdNYhJamQVFavSS3iZCxlVqn9xfD4QAyT_Eqv1etUyM2zmNHA99PFiIxI1NbmnZQpTBNeeFmau1ZYFwnG59tWfOX3lVTEcZIMCV1fvp7KFmqJA8Y-JCGULLc186orD-ybxXK7KPj_652Nglq8a_yeXkKszYsY7wx',
    createdAt: '07/17/2026',
  },
  {
    id: 'mock-4',
    name: 'A. BECKER',
    position: 'GK',
    country: 'Germany',
    club: 'Munich FC',
    ovr: 90,
    pac: 85,
    sho: 45,
    pas: 80,
    dri: 84,
    def: 45,
    phy: 78,
    theme: 'theme-toty',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQfKoVwlzLKqNZC--eNWCJ4X6AfhsqqkzhRq-8P8kpuqwd5bv3h8fFeYu1Zh8K3hZ4OmUtFfTIqbJVCX9YAv90AqnDy7Hox6cJG8Gtk2QngUII1CVAIgU95oEolHwEDEtNxfO4Fqh-3SPEpna2tD43UdxnAnD71NGhOruXdYuxPaIX-gHCrGjamAx6A4NojVXCcYDKHXRrCqeMUjJwLzDwLKfB3TH0gNJaUj4a6uvwc_uCopCPDeUcz4PWTa34UE-67JQj0cQVPkXy',
    flagUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAj1JG1bjGpw7tq6-MBLTJOejdGr4bDMAEqmY-cK_L8tTDp9UUvWMec86HpCcU_vUGUMBH3FZ0xtrQY9otazKZUD1t3hrYcMI8Htf1mD1GxjE8mZrKe45yeCJc6o3m0wZidBj7yaDjkYklxE9uQehsgY_Dxr-Od0OH11wnegCurtVd0T6LMi_fnc5wqxSGdI185qnbe9Ftj73nDhZwiluRQ-t9iRuqxPwqydEfzh5ERfY_LBE4NRO-E0OZ73-DIDS0Nmv2jYLBLxj8m',
    clubUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGmvRB9nSvhDrv_21VNzJ6lIBOvRRhZpEp3CsEiAvBEq_-hmfXSLP0teMrixsDUxKKgdL1ZhODAWlENfB3GYzf25pVQJqwShD1Q49cZAxLNc_NJdNYhJamQVFavSS3iZCxlVqn9xfD4QAyT_Eqv1etUyM2zmNHA99PFiIxI1NbmnZQpTBNeeFmau1ZYFwnG59tWfOX3lVTEcZIMCV1fvp7KFmqJA8Y-JCGULLc186orD-ybxXK7KPj_652Nglq8a_yeXkKszYsY7wx',
    createdAt: '07/18/2026',
  },
];

const CardGallery: React.FC = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState<CardData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('Recent');

  // Card Parallax Tilt State on individual cards
  const [cardTilts, setCardTilts] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem('saved_cards');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) {
          setCards(parsed);
          return;
        }
      } catch (e) {
        console.error(e);
      }
    }
    // Initialize mock cards if local storage is empty
    setCards(INITIAL_MOCK_CARDS);
    localStorage.setItem('saved_cards', JSON.stringify(INITIAL_MOCK_CARDS));
  }, []);

  // Update LocalStorage whenever cards state changes
  const updateSavedCards = (updatedList: CardData[]) => {
    setCards(updatedList);
    localStorage.setItem('saved_cards', JSON.stringify(updatedList));
  };

  // Edit card - redirects to editor after seeding state
  const handleEdit = (card: CardData) => {
    localStorage.setItem('edit_card_data', JSON.stringify(card));
    navigate('/editor');
  };

  // Duplicate card
  const handleDuplicate = (card: CardData) => {
    const duplicated: CardData = {
      ...card,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name: `${card.name} COPY`,
      createdAt: new Date().toLocaleDateString(),
    };
    const updated = [duplicated, ...cards];
    updateSavedCards(updated);
  };

  // Delete card
  const handleDelete = (id: string) => {
    const updated = cards.filter(card => card.id !== id);
    updateSavedCards(updated);
  };

  // Tilt event handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const cardRect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - cardRect.left;
    const y = e.clientY - cardRect.top;
    
    const centerX = cardRect.width / 2;
    const centerY = cardRect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    setCardTilts(prev => ({
      ...prev,
      [id]: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
    }));
  };

  const handleMouseLeave = (id: string) => {
    setCardTilts(prev => ({
      ...prev,
      [id]: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    }));
  };

  // Filter and Sort Logic
  const filteredCards = cards
    .filter(card => {
      const matchSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          card.position.toLowerCase().includes(searchTerm.toLowerCase());
      const matchTheme = selectedTheme === 'all' || card.theme === `theme-${selectedTheme.toLowerCase()}`;
      return matchSearch && matchTheme;
    })
    .sort((a, b) => {
      if (sortBy === 'OvrHighToLow') {
        return b.ovr - a.ovr;
      }
      if (sortBy === 'OvrLowToHigh') {
        return a.ovr - b.ovr;
      }
      // Default: Recently Created
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() || b.id.localeCompare(a.id);
    });

  return (
    <div className="flex-grow flex flex-col px-container-margin py-stack-lg max-w-7xl mx-auto w-full gap-stack-lg pt-24 min-h-[calc(100vh-100px)]">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
        <h1 className="font-display-lg text-headline-lg text-on-surface">Card Gallery</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <input 
              className="w-full bg-surface-container-high border border-white/10 rounded-lg pl-10 pr-4 py-2 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors font-label-sm text-label-sm placeholder:text-outline-variant" 
              placeholder="Search players..." 
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          {/* Sort Dropdown */}
          <select 
            className="bg-surface-container-high border border-white/10 rounded-lg px-4 py-2 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors font-label-sm text-label-sm cursor-pointer"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="Recent">Recently Created</option>
            <option value="OvrHighToLow">Rating (High to Low)</option>
            <option value="OvrLowToHigh">Rating (Low to High)</option>
          </select>
        </div>
      </div>

      {/* Theme Filters */}
      <div className="flex flex-wrap gap-2">
        <button 
          onClick={() => setSelectedTheme('all')}
          className={`px-4 py-2 rounded-full font-label-sm text-label-sm border transition-colors cursor-pointer ${
            selectedTheme === 'all' 
              ? 'bg-primary-container text-on-primary-container border-primary/30' 
              : 'glass-panel text-on-surface hover:bg-surface-variant'
          }`}
        >
          All Themes
        </button>
        <button 
          onClick={() => setSelectedTheme('toty')}
          className={`px-4 py-2 rounded-full font-label-sm text-label-sm border transition-colors cursor-pointer ${
            selectedTheme === 'toty' 
              ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' 
              : 'glass-panel text-on-surface hover:bg-surface-variant'
          }`}
        >
          TOTY
        </button>
        <button 
          onClick={() => setSelectedTheme('gold')}
          className={`px-4 py-2 rounded-full font-label-sm text-label-sm border transition-colors cursor-pointer ${
            selectedTheme === 'gold' 
              ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' 
              : 'glass-panel text-on-surface hover:bg-surface-variant'
          }`}
        >
          Gold
        </button>
        <button 
          onClick={() => setSelectedTheme('icon')}
          className={`px-4 py-2 rounded-full font-label-sm text-label-sm border transition-colors cursor-pointer ${
            selectedTheme === 'icon' 
              ? 'bg-white/20 text-white border-white' 
              : 'glass-panel text-on-surface hover:bg-surface-variant'
          }`}
        >
          Icon
        </button>
      </div>

      {/* Gallery Cards Grid */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter mt-4">
          {filteredCards.map((card) => (
            <div 
              key={card.id}
              className="card-tilt group"
              onMouseMove={e => handleMouseMove(e, card.id)}
              onMouseLeave={() => handleMouseLeave(card.id)}
            >
              <div 
                style={{ transform: cardTilts[card.id] || 'none', transition: cardTilts[card.id] ? 'none' : 'transform 0.5s ease' }}
                className={`glass-panel rounded-xl p-card-padding flex flex-col items-center gap-4 relative overflow-hidden glow-hover transition-all duration-200 ${
                  card.theme === 'theme-toty' 
                    ? 'border-t-2 border-t-tertiary/50 holographic-shine' 
                    : card.theme === 'theme-gold' 
                      ? 'border border-[#FFD700]/30' 
                      : card.theme === 'theme-icon' 
                        ? 'border border-gray-400/30' 
                        : 'border border-outline-variant/30'
                }`}
              >
                {/* Background Gradient overlay based on Theme */}
                {card.theme === 'theme-toty' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-tertiary/20 to-primary/5 pointer-events-none"></div>
                )}
                {card.theme === 'theme-gold' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-transparent pointer-events-none"></div>
                )}
                {card.theme === 'theme-icon' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
                )}

                {/* Card Top Rating */}
                <div className="flex justify-between w-full z-10 font-label-sm text-label-sm">
                  <span className={`font-bold ${
                    card.theme === 'theme-toty' 
                      ? 'text-tertiary' 
                      : card.theme === 'theme-gold' 
                        ? 'text-[#FFD700]' 
                        : 'text-primary'
                  }`}>
                    {card.ovr}
                  </span>
                  <span className="text-on-surface-variant uppercase text-[10px]">
                    {card.theme.replace('theme-', '')}
                  </span>
                </div>

                {/* Player Photo */}
                <div className={`w-28 h-28 rounded-full overflow-hidden border-2 z-10 ${
                  card.theme === 'theme-toty' 
                    ? 'border-tertiary shadow-[0_0_15px_rgba(47,217,244,0.4)]' 
                    : card.theme === 'theme-gold' 
                      ? 'border-[#FFD700]/50' 
                      : 'border-white/10'
                }`}>
                  <img 
                    className={`w-full h-full object-cover ${card.theme === 'theme-icon' ? 'grayscale opacity-85' : ''}`} 
                    alt={card.name} 
                    src={card.photoUrl}
                  />
                </div>

                {/* Name & Position */}
                <div className="text-center z-10 w-full px-2">
                  <h3 className="font-title-md text-title-md text-on-surface uppercase tracking-wide truncate">
                    {card.name}
                  </h3>
                  <p className="font-label-sm text-label-sm text-tertiary">
                    {card.position}
                  </p>
                </div>

                {/* Hover Actions Panel */}
                <div className="absolute inset-0 bg-surface/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center gap-3 transition-opacity duration-200 z-20">
                  <button 
                    onClick={() => handleEdit(card)}
                    className="bg-tertiary text-on-tertiary px-6 py-2 rounded font-label-sm text-xs font-bold flex items-center gap-2 hover:bg-tertiary/90 transition-colors w-3/4 justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span> Edit Card
                  </button>
                  <button 
                    onClick={() => handleDuplicate(card)}
                    className="glass-panel text-on-surface px-6 py-2 rounded font-label-sm text-xs border border-white/20 flex items-center gap-2 hover:bg-white/10 transition-colors w-3/4 justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span> Duplicate
                  </button>
                  <button 
                    onClick={() => handleDelete(card.id)}
                    className="bg-error/20 border border-error/40 text-error px-6 py-2 rounded font-label-sm text-xs flex items-center gap-2 hover:bg-error hover:text-white transition-colors w-3/4 justify-center cursor-pointer font-bold"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-surface-container/20 rounded-2xl border border-white/5">
          <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">folder_open</span>
          <p className="text-on-surface-variant font-title-md">No cards found matching current filters.</p>
        </div>
      )}
    </div>
  );
};

export default CardGallery;
