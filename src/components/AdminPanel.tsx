import { useState } from "react";

export const AdminPanel = ({ onRefresh }: { onRefresh: () => void }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Medicines");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        name, 
        price: parseFloat(price), 
        category, 
        image_url: `https://placehold.co/400x400?text=${name}` 
      })
    });

    setName(""); setPrice("");
    setLoading(false);
    onRefresh(); // Refresh the main product list
    alert("Product added!");
  };

  return (
    <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-200 mb-8 animate-in fade-in slide-in-from-top-4">
      <h2 className="text-xl font-bold text-emerald-800 mb-4">Inventory Management</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Medicine Name" className="p-2 rounded-lg border" required />
        <input value={price} onChange={e => setPrice(e.target.value)} type="number" placeholder="Price" className="p-2 rounded-lg border" required />
        <select value={category} onChange={e => setCategory(e.target.value)} className="p-2 rounded-lg border">
          <option>Medicines</option>
          <option>Vitamins</option>
          <option>First Aid</option>
        </select>
        <button disabled={loading} className="bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition">
          {loading ? "Saving..." : "Add to Store"}
        </button>
      </form>
    </div>
  );
};