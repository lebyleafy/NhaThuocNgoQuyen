import type { Product } from "../types";

// 1. Update the interface to include onAddToCart
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 p-4 transition-all hover:shadow-xl hover:border-blue-100 flex flex-col h-full">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-50 mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
        />
        {product.discount && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">
            Save {product.discount}%
          </span>
        )}
      </div>
      
      {/* Product Details */}
      <div className="flex-1 flex flex-col">
        <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mb-1">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 mb-2 leading-tight">
          {product.name}
        </h3>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-lg font-black text-slate-900">${product.price.toFixed(2)}</span>
            {product.discount && (
               <span className="text-xs text-slate-400 line-through">
                 ${(product.price * (1 + product.discount/100)).toFixed(2)}
               </span>
            )}
          </div>
          
          {/* 2. Call the function on button click */}
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl transition-all shadow-md shadow-blue-100 active:scale-95"
            aria-label="Add to cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};