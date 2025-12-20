import type { CartItem } from "../types";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
}

export const Cart = ({ isOpen, onClose, items }: CartProps) => {
  // Calculate total price based on price * quantity
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-[100] ${isOpen ? "visible" : "invisible"}`}>
      {/* 1. Backdrop Overlay */}
      <div 
        className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`} 
        onClick={onClose} 
      />
      
      {/* 2. Side Drawer Panel */}
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="flex h-full flex-col">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-800">My Basket</h2>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                {items.length} {items.length === 1 ? 'Product' : 'Products'}
              </p>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="bg-slate-50 p-6 rounded-full mb-4">
                  <svg className="h-12 w-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <p className="text-slate-500 font-medium">Your basket is currently empty</p>
                <button 
                  onClick={onClose}
                  className="mt-4 text-blue-600 font-bold hover:underline"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-slate-50 border border-slate-100">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="h-full w-full object-contain p-2" 
                      />
                    </div>
                    
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-slate-800 line-clamp-1">{item.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">{item.category}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium text-slate-400">Qty: {item.quantity}</span>
                        </div>
                        <p className="text-sm font-extrabold text-blue-600">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer / Checkout Area */}
          {items.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50/50 p-6">
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-slate-500 text-sm">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-sm">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-slate-800 pt-2 border-t border-slate-200">
                  <span>Total Payable</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-200 active:scale-[0.98]">
                Secure Checkout
              </button>
              <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest">
                🔒 Secure SSL Encrypted Payment
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};