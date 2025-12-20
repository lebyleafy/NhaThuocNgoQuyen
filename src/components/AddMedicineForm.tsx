import { useState } from "react";

export const AddMedicineForm = () => {
  const [formData, setFormData] = useState({ name: '', category: '', price: '', discount: '0' });
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Please select an image");

    // Convert file to base64 or use FormData for the API
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const response = await fetch('/api/admin/add-medicine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, imageFile: reader.result, filename: file.name })
      });
      if (response.ok) alert("Medicine Uploaded!");
    };
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 bg-white rounded-2xl shadow-sm border border-slate-200 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-6">Add New Medicine</h2>
      <input type="text" placeholder="Medicine Name" className="w-full mb-4 p-2 border rounded" 
        onChange={(e) => setFormData({...formData, name: e.target.value})} required />
      <input type="text" placeholder="Category" className="w-full mb-4 p-2 border rounded" 
        onChange={(e) => setFormData({...formData, category: e.target.value})} required />
      <input type="number" placeholder="Price ($)" className="w-full mb-4 p-2 border rounded" 
        onChange={(e) => setFormData({...formData, price: e.target.value})} required />
      <input type="file" className="mb-6" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
      <button type="submit" className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold">
        Save to Inventory
      </button>
    </form>
  );
};