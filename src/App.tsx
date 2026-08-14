import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { BrandMarquee } from './components/BrandMarquee';
import { OutfitBuilder } from './components/OutfitBuilder';
import { ProductCatalog } from './components/ProductCatalog';
import { CombosSection } from './components/CombosSection';
import { OrderSection } from './components/OrderSection';
import { TikTokShowcase } from './components/TikTokShowcase';
import { StoreInfoSection } from './components/StoreInfoSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SizeAdvisorModal } from './components/SizeAdvisorModal';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Product, CartItem } from './types';
import { PRODUCTS, STORE_INFO } from './data/storeData';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('leslie_store_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [isSizeAdvisorOpen, setIsSizeAdvisorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('leslie_store_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleAddToCart = (product: Product, size: string, quantity: number = 1) => {
    setCartItems(prev => {
      const itemId = `${product.id}-${size}`;
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [
          ...prev,
          {
            id: itemId,
            product,
            selectedSize: size,
            quantity
          }
        ];
      }
    });

    showToast(`✓ Agregado: ${product.name} (Talla ${size})`);
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    showToast('Prenda eliminada del carrito');
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast('Carrito vaciado');
  };

  const handleDirectWhatsApp = (product: Product, size: string, quantity: number = 1) => {
    const totalCRC = product.priceCRC * quantity;
    const msg = `🐺 *CONSULTA / PEDIDO DIRECTO - LESLIE STORE*\n\n` +
      `¡Hola! Me interesa la siguiente prenda:\n` +
      `• *${product.name}*\n` +
      `• Marca: ${product.brand}\n` +
      `• Talla: *${size}*\n` +
      `• Cantidad: ${quantity}\n` +
      `• Total: ₡${totalCRC.toLocaleString()}\n\n` +
      `¿Tienen disponible para entrega en Puntarenas o envío por Correos de CR?`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/50671949843?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const handleAddQuickItem = (productId: string, size: string) => {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (prod) {
      handleAddToCart(prod, size, 1);
    }
  };

  const handleNavigateTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProceedToOrderFromCart = () => {
    setIsCartOpen(false);
    handleNavigateTo('pedidos');
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-600 selection:text-white font-sans antialiased">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-xs shadow-2xl flex items-center gap-2.5 animate-in fade-in slide-in-from-top-2 border border-white/20">
          <CheckCircle2 className="w-4 h-4 text-cyan-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar with Blue & Purple Styling */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateTo={handleNavigateTo}
        onOpenSizeAdvisor={() => setIsSizeAdvisorOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Banner with Modern Light & Indigo/Violet Gradient Theme */}
        <HeroBanner
          onExploreCatalog={() => handleNavigateTo('catalogo')}
          onGoToOrders={() => handleNavigateTo('pedidos')}
          onGoToCombos={() => handleNavigateTo('combos')}
          onGoToOutfitBuilder={() => handleNavigateTo('armador-outfits')}
          onGoToLocation={() => handleNavigateTo('ubicacion')}
          onOpenSizeAdvisor={() => setIsSizeAdvisorOpen(true)}
        />

        {/* Rolling Brands Marquee */}
        <BrandMarquee />

        {/* Interactive 3-Piece Outfit Builder with 15% Discount */}
        <OutfitBuilder
          onAddToCart={handleAddToCart}
          onDirectWhatsApp={handleDirectWhatsApp}
          onOpenSizeAdvisor={() => setIsSizeAdvisorOpen(true)}
        />

        {/* Product Catalog with Categories, Brand & Price Filters */}
        <ProductCatalog
          onSelectProduct={(product) => setSelectedProductModal(product)}
          onAddToCart={handleAddToCart}
          onDirectWhatsApp={handleDirectWhatsApp}
          initialSearch={searchQuery}
          onOpenSizeAdvisor={() => setIsSizeAdvisorOpen(true)}
        />

        {/* Combos and Special Packs */}
        <CombosSection
          onAddToCart={handleAddToCart}
          onDirectWhatsApp={handleDirectWhatsApp}
          onSelectProduct={(product) => setSelectedProductModal(product)}
          onGoToOutfitBuilder={() => handleNavigateTo('armador-outfits')}
        />

        {/* TikTok & Social Showcase */}
        <TikTokShowcase />

        {/* Order Section (Apartado de Pedidos con SINPE Móvil) */}
        <OrderSection
          items={cartItems}
          onAddQuickItem={handleAddQuickItem}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* Physical Store Info & Location (Frente al CTP El Roble) */}
        <StoreInfoSection />

        {/* Reviews Section (5.0 ⭐ Google Maps) */}
        <ReviewsSection />
      </main>

      {/* Footer */}
      <Footer onNavigateTo={handleNavigateTo} />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProductModal}
        onClose={() => setSelectedProductModal(null)}
        onAddToCart={handleAddToCart}
        onDirectWhatsApp={handleDirectWhatsApp}
        onOpenSizeAdvisor={() => {
          setSelectedProductModal(null);
          setIsSizeAdvisorOpen(true);
        }}
      />

      {/* Size & Fit Advisor Modal */}
      <SizeAdvisorModal
        isOpen={isSizeAdvisorOpen}
        onClose={() => setIsSizeAdvisorOpen(false)}
        onSelectSize={(size) => {
          showToast(`Talla ${size} seleccionada como preferencia`);
        }}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToOrder={handleProceedToOrderFromCart}
      />

      {/* Floating WhatsApp Quick Contact Button */}
      <FloatingWhatsApp />
    </div>
  );
}
