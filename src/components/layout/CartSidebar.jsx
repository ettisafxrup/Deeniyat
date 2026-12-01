import { useEffect } from 'react';
import { X, Trash2, ShoppingBag, Minus, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CartSidebar({ isOpen, onClose, cartItems = [], onChangeQuantity, onRemoveItem }) {
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);

  // Escape closes the drawer; the page behind it doesn't scroll while it's open
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-brand-deep/60 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-brand-light shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 bg-brand-deep pattern-islamic flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-white flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-brand-accent" /> Your Cart
            </h2>
            <button
              onClick={onClose}
              aria-label="Close cart"
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <ShoppingBag className="w-10 h-10 text-brand-accent mx-auto" />
                <p className="font-serif text-xl text-brand-primary">Your cart is empty</p>
                <p className="text-xs text-zinc-500">Add an attar or a combo set to begin.</p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-3 bg-white p-3 rounded-2xl border border-brand-primary/10">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-sage shrink-0">
                    {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-lg font-semibold text-brand-primary leading-tight truncate">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-zinc-300 hover:text-red-500 transition-colors p-1 -mr-1 rounded-md cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-2">{item.selectedSize}</p>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-brand-primary/15 bg-brand-light">
                        <button
                          onClick={() => onChangeQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-brand-primary hover:bg-brand-sage rounded-full cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-brand-primary">{item.quantity}</span>
                        <button
                          onClick={() => onChangeQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-brand-primary hover:bg-brand-sage rounded-full cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-black text-brand-primary">{item.finalPrice * item.quantity} BDT</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-brand-accent/40 bg-white space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Subtotal</span>
              <span className="font-serif text-3xl font-bold text-brand-primary">{subtotal} BDT</span>
            </div>
            <p className="text-[11px] text-zinc-500 -mt-2">Delivery charge is added at checkout.</p>

            <button
              onClick={handleCheckout}
              disabled={cartItems.length === 0}
              type="button"
              className="w-full py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center cursor-pointer bg-brand-primary hover:bg-brand-emerald text-white active:translate-y-px disabled:bg-zinc-200 disabled:text-zinc-400 disabled:shadow-none disabled:cursor-not-allowed"
            >
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
