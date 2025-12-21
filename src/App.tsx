// App.tsx
import { useState, useEffect } from "react";
import type { Product, CartItem } from "./types";
import { ProductCard } from "./components/ProductCard";
import { Cart } from "./components/Cart";
import { PrescriptionUpload } from "./components/PrescriptionUpload";
import { AdminPanel } from "./components/AdminPanel";
import { LoginModal } from "./components/LoginModal"; // Import the modal

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // FIXED: Separated the Admin view from the Login Modal state
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false); 
  const [isLoading, setIsLoading] = useState(true);

  // Check if user was already logged in
  useEffect(() => {
    fetchProducts(); 
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
    setIsLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsAdmin(false);
  };

  const handleLoginSuccess = (token: string) => {
    localStorage.setItem('admin_token', token);
    setIsAdmin(true); // Only now do we show the Admin Panel
    setIsLoginOpen(false); // Close the modal
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b px-8 py-3 flex justify-between items-center">
        <div className="text-2xl font-black text-blue-600">PHARMA<span className="text-emerald-500">CITY</span></div>
        
        <div className="flex-1 max-w-md mx-8">
           <input 
            type="text" 
            placeholder="Search medicine database..." 
            className="w-full bg-slate-100 border-none rounded-full py-2 px-6"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-4">
          <button onClick={() => setIsCartOpen(true)} className="p-2 relative">
            🛒 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">{cart.length}</span>
          </button>
          
          {/* FIXED: Button now opens Modal instead of toggling AdminPanel directly */}
          {isAdmin ? (
            <button 
              onClick={handleLogout} 
              className="bg-slate-800 text-white px-6 py-2 rounded-full font-bold text-sm"
            >
              Exit Admin
            </button>
          ) : (
            <button 
              onClick={() => setIsLoginOpen(true)} 
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        {isAdmin && <AdminPanel onRefresh={fetchProducts} />}

        {!isAdmin && (
          <header className="bg-gradient-to-r from-blue-600 to-emerald-500 rounded-3xl p-12 text-white mb-12 shadow-xl">
            <h1 className="text-4xl font-black mb-4">Your Health, Delivered.</h1>
            <p className="text-blue-50">Upload a prescription or browse our medicine inventory.</p>
          </header>
        )}

        <PrescriptionUpload />

        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 text-slate-800">Inventory</h2>
          {isLoading ? (
            <div className="grid grid-cols-4 gap-6">
              {[1,2,3,4].map(i => <div key={i} className="h-64 bg-slate-200 animate-pulse rounded-2xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} />
      
      {/* New Login Modal Component */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLoginSuccess={handleLoginSuccess} 
      />
    </div>
  );
}