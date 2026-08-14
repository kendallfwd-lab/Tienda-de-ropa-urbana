import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  Sparkles, 
  Flame, 
  Clock, 
  Ruler,
  Percent,
  Check
} from 'lucide-react';
import { WolfLogo } from './WolfLogo';
import { STORE_INFO } from '../data/storeData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateTo: (sectionId: string) => void;
  onOpenSizeAdvisor?: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onNavigateTo,
  onOpenSizeAdvisor,
  searchQuery = '',
  onSearchChange
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchQuery);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateTo(sectionId);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) {
      onSearchChange(searchInput);
    }
    onNavigateTo('catalogo');
  };

  return (
    <>
      {/* Top Notification Bar - Streetwear Black Bar with Red & Dark Blue Accents */}
      <div className="bg-zinc-950 text-white text-xs font-semibold py-2 px-4 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Left: Location & Schedule */}
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>Puntarenas, El Roble (Frente al CTP)</span>
            </span>

            <span className="hidden md:flex items-center gap-1 text-zinc-400">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              <span>Lun a Sáb: 9am - 7pm • Dom: 10am - 5pm</span>
            </span>
          </div>

          {/* Right: Quick actions */}
          <div className="flex items-center gap-3 text-[11px] sm:text-xs">
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-200">
              <span className="px-1.5 py-0.2 rounded bg-blue-950 text-blue-300 text-[10px] font-black uppercase">SINPE</span>
              <span><strong>7194-9843</strong></span>
            </div>

            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-bold text-zinc-200 hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
              <span>WhatsApp Directo</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header - Clean White Base with Dark Elements */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-zinc-200 py-3'
            : 'bg-white border-b border-zinc-200 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div 
              onClick={() => handleNavClick('inicio')}
              className="cursor-pointer select-none"
            >
              <WolfLogo size={44} showText={true} />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <button
                onClick={() => handleNavClick('catalogo')}
                className="px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100 transition-all"
              >
                Catálogo Oversize
              </button>

              <button
                onClick={() => handleNavClick('armador-outfits')}
                className="px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-zinc-950 text-white hover:bg-zinc-900 transition-all flex items-center gap-1.5 shadow-sm border border-zinc-800"
              >
                <span className="px-1 py-0.2 rounded bg-red-600 text-white text-[10px] font-black">-15%</span>
                <span>Armar Outfit</span>
              </button>

              <button
                onClick={() => handleNavClick('combos')}
                className="px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100 transition-all"
              >
                Combos Clemont
              </button>

              <button
                onClick={() => handleNavClick('pedidos')}
                className="px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100 transition-all"
              >
                Apartar Pedido
              </button>

              <button
                onClick={() => handleNavClick('tiktok')}
                className="px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100 transition-all flex items-center gap-1"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span>TikTok ({STORE_INFO.followersTikTok})</span>
              </button>

              <button
                onClick={() => handleNavClick('ubicacion')}
                className="px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100 transition-all"
              >
                Ubicación
              </button>
            </nav>

            {/* Right Tools: Size advisor, Search & Cart Button */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Size advisor button */}
              {onOpenSizeAdvisor && (
                <button
                  onClick={onOpenSizeAdvisor}
                  title="Calcular Talla"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-300 bg-zinc-50 hover:bg-zinc-100 text-zinc-900 text-xs font-black tracking-wider uppercase transition-colors"
                >
                  <Ruler className="w-3.5 h-3.5 text-blue-900" />
                  <span>Guía de Tallas</span>
                </button>
              )}

              {/* Quick Search Bar */}
              <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative">
                <input
                  type="text"
                  placeholder="Buscar oversize, jeans, gorra..."
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    if (onSearchChange) onSearchChange(e.target.value);
                  }}
                  className="w-48 xl:w-56 bg-zinc-50 border border-zinc-300 rounded-xl pl-8 pr-3 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all"
                />
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 pointer-events-none" />
              </form>

              {/* Cart Drawer Trigger Button */}
              <button
                id="cart-button"
                onClick={onOpenCart}
                aria-label="Abrir carrito de compras"
                className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-zinc-950 hover:bg-zinc-900 text-white font-black text-xs shadow-md transition-all active:scale-95 border border-zinc-800"
              >
                <ShoppingBag className="w-4 h-4 text-white" />
                <span className="hidden sm:inline tracking-wider uppercase">Carrito</span>
                <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center shadow">
                  {cartCount}
                </span>
              </button>

              {/* Mobile menu toggle button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Abrir menú"
                className="lg:hidden p-2 rounded-xl text-zinc-900 hover:bg-zinc-100 border border-zinc-300 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-zinc-200 px-4 pt-3 pb-6 space-y-4 shadow-xl animate-in slide-in-from-top-2">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Buscar oversize, jeans, gorra..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (onSearchChange) onSearchChange(e.target.value);
                }}
                className="w-full bg-zinc-50 border border-zinc-300 rounded-xl pl-9 pr-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-950"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
            </form>

            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button
                onClick={() => handleNavClick('catalogo')}
                className="p-3 text-left rounded-xl bg-zinc-50 hover:bg-zinc-100 text-zinc-900 transition-colors uppercase"
              >
                👕 Catálogo Oversize
              </button>

              <button
                onClick={() => handleNavClick('armador-outfits')}
                className="p-3 text-left rounded-xl bg-zinc-950 text-white transition-colors uppercase flex items-center justify-between"
              >
                <span>✨ Armar Outfit</span>
                <span className="text-[10px] bg-red-600 px-1 rounded">-15%</span>
              </button>

              <button
                onClick={() => handleNavClick('combos')}
                className="p-3 text-left rounded-xl bg-zinc-50 hover:bg-zinc-100 text-zinc-900 transition-colors uppercase"
              >
                🏷️ Combos Clemont
              </button>

              <button
                onClick={() => handleNavClick('pedidos')}
                className="p-3 text-left rounded-xl bg-zinc-50 hover:bg-zinc-100 text-zinc-900 transition-colors uppercase"
              >
                📦 Apartar Pedido
              </button>

              <button
                onClick={() => handleNavClick('tiktok')}
                className="p-3 text-left rounded-xl bg-zinc-50 hover:bg-zinc-100 text-zinc-900 transition-colors uppercase"
              >
                🎬 TikTok ({STORE_INFO.followersTikTok})
              </button>

              <button
                onClick={() => handleNavClick('ubicacion')}
                className="p-3 text-left rounded-xl bg-zinc-50 hover:bg-zinc-100 text-zinc-900 transition-colors uppercase"
              >
                📍 El Roble (Frente CTP)
              </button>
            </div>

            {onOpenSizeAdvisor && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSizeAdvisor();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-zinc-100 border border-zinc-300 text-zinc-900 font-bold text-xs flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Ruler className="w-4 h-4 text-blue-900" />
                <span>Calcular mi Talla (Boxy &amp; Oversize)</span>
              </button>
            )}

            <div className="pt-2 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-600">
              <span>SINPE Móvil: <strong>7194-9843</strong></span>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 font-bold flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-emerald-600 text-white" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

