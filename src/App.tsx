import { useState, useEffect } from "react";
import type { Product, CartItem } from "./types";
import { ProductCard } from "./components/ProductCard";
import { Cart } from "./components/Cart";
import { PrescriptionUpload } from "./components/PrescriptionUpload";

export default function App() {
  // 1. State Management
  const [products, setProducts] = useState<Product[]>([]); // Replaces MOCK_PRODUCTS
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 2. Fetch Products from Backend on Mount
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Database connection error:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  // 3. Logic: Filter Products (Now using dynamic products state)
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 4. Logic: Add to Cart
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* NAVIGATION BAR */}
      <nav className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-bold text-blue-600 tracking-tight">
            PHARMA<span className="text-emerald-500">CITY</span>
          </div>
          
          <div className="hidden md:block relative w-96">
            <input
              type="text"
              placeholder="Search medicines..."
              className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 transition-all text-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-5">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                {totalItems}
              </span>
            )}
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold text-sm hover:bg-blue-700 transition shadow-md shadow-blue-100">
            Login
          </button>
        </div>
      </nav>

      <header className="bg-gradient-to-br from-blue-700 via-blue-600 to-emerald-500 pt-16 pb-24 px-6 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Your Health, Delivered.</h1>
        <p className="mt-4 text-blue-50 text-lg opacity-90 max-w-xl mx-auto">
          Order prescription and OTC medicines from the most trusted pharmacy chain in Vietnam.
        </p>
      </header>

      <section className="max-w-3xl mx-auto px-6 -mt-12 relative z-10">
        <PrescriptionUpload />
      </section>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {searchTerm ? `Search results for "${searchTerm}"` : "Best Sellers"}
            </h2>
          </div>
        </div>
        
        {isLoading ? (
          <div className="text-center py-20">Loading products from database...</div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
            <p className="text-slate-500 text-lg font-medium">No products match your search.</p>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
           {/* Footers links... */}
        </div>
      </footer>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} />
    </div>
  );
}