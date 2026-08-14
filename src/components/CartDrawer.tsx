import React from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  MessageCircle, 
  Plus, 
  Minus,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { CartItem } from '../types';
import { STORE_INFO } from '../data/storeData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onProceedToOrder: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToOrder
}) => {
  if (!isOpen) return null;

  const subtotalCRC = items.reduce((sum, item) => sum + item.product.priceCRC * item.quantity, 0);
  const subtotalUSD = Math.round(subtotalCRC / 515);

  const handleQuickWhatsAppCheckout = () => {
    if (items.length === 0) return;

    let msg = `🐺 *CONSULTA / PEDIDO DESDE EL CARRITO - LESLIE STORE*\n\n`;
    msg += `¡Hola! Me interesan las siguientes prendas de su tienda:\n\n`;
    items.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.product.name}*\n`;
      msg += `   • Talla: *${item.selectedSize}*\n`;
      msg += `   • Cantidad: ${item.quantity}\n`;
      msg += `   • Subtotal: ₡${(item.product.priceCRC * item.quantity).toLocaleString()}\n\n`;
    });
    msg += `💰 *Subtotal Prendas:* *₡${subtotalCRC.toLocaleString()}* (~$${subtotalUSD} USD)\n\n`;
    msg += `¿Tienen disponibilidad en El Roble o para envío por Correos de Costa Rica / Express?`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/50671949843?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l-2 border-zinc-950 shadow-2xl flex flex-col text-zinc-900">
          
          {/* Header */}
          <div className="p-5 border-b-2 border-zinc-950 flex items-center justify-between bg-zinc-950 text-white">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-base uppercase tracking-wider">Tu Carrito de Ropa</h3>
                <p className="text-xs text-zinc-400 font-bold uppercase">
                  {items.length} {items.length === 1 ? 'prenda' : 'prendas'} en orden
                </p>
              </div>
            </div>

            <button
              id="close-cart-drawer"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-zinc-50">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-zinc-950 flex items-center justify-center text-2xl shadow-sm">
                  🛒
                </div>
                <div className="space-y-1">
                  <h4 className="font-black text-zinc-950 text-base uppercase">Tu carrito está vacío</h4>
                  <p className="text-xs text-zinc-500 max-w-xs">
                    Explora nuestro catálogo con camisetas oversize, combos Clemont y gorras exclusivas.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-900 text-white font-black text-xs rounded-xl shadow-md uppercase tracking-wider transition-all border border-zinc-800"
                >
                  Ver Catálogo Urbano
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-zinc-500 pb-1 font-bold uppercase tracking-wider">
                  <span>Prendas seleccionadas:</span>
                  <button
                    onClick={onClearCart}
                    className="text-red-600 hover:text-red-700 flex items-center gap-1 font-black"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Vaciar
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-white border-2 border-zinc-950 flex gap-3.5 items-center shadow-sm"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover bg-zinc-100 shrink-0 border border-zinc-200"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[10px] uppercase font-black text-blue-900">
                        {item.product.brand}
                      </span>
                      <h5 className="text-xs font-black text-zinc-950 truncate uppercase">
                        {item.product.name}
                      </h5>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-300 text-[10px] font-black text-zinc-800">
                          Talla {item.selectedSize}
                        </span>
                        <span className="font-mono text-zinc-950 font-black">
                          ₡{(item.product.priceCRC * item.quantity).toLocaleString()}
                        </span>
                      </div>

                      {/* Quantity buttons */}
                      <div className="flex items-center gap-2 pt-1">
                        <div className="flex items-center rounded-lg bg-zinc-100 border border-zinc-300">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-zinc-600 hover:text-zinc-950"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-black text-zinc-950 font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-zinc-600 hover:text-zinc-950"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[11px] text-zinc-400 hover:text-red-600 transition-colors ml-auto font-black uppercase"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Footer Subtotal & Action */}
          {items.length > 0 && (
            <div className="p-5 border-t-2 border-zinc-950 bg-white space-y-3">
              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-zinc-500 font-bold uppercase">Subtotal prendas:</span>
                  <span className="text-2xl font-black text-zinc-950 font-mono">
                    ₡{subtotalCRC.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-zinc-400 font-bold">
                  <span>Aprox. en Dólares:</span>
                  <span className="font-mono">≈ ${subtotalUSD} USD</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-zinc-600 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
                  <span>Envíos Correos de CR o retiro en El Roble</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onProceedToOrder();
                  }}
                  className="w-full py-3.5 px-4 rounded-2xl bg-zinc-950 hover:bg-zinc-900 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 border border-zinc-800"
                >
                  <span>Continuar con Datos de Entrega</span>
                  <ArrowRight className="w-4 h-4 text-red-500" />
                </button>

                <button
                  onClick={handleQuickWhatsAppCheckout}
                  className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                  <span>Enviar Carrito por WhatsApp</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

