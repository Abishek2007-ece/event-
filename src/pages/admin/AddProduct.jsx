import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { useAdminData } from '../../context/AdminDataContext';

export default function AddProduct() {
  const navigate = useNavigate();
  const { addProduct } = useAdminData();
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    sku: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct(form);
    navigate('/admin/products');
  };

  return (
    <div className="admin-page mx-auto max-w-2xl">
      <div>
        <p className="admin-kicker">Catalogue / Products</p>
        <h1 className="admin-title">Add product</h1>
        <p className="admin-description">Create a precise, well-presented entry for your collection.</p>
      </div>

      <form onSubmit={handleSubmit} className="admin-surface space-y-5 p-5 sm:p-7">
        <Input
          label="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <div className="flex flex-col gap-2">
          <label className="admin-label">Description</label>
          <textarea
            rows="3"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-[4px] border border-[#d7d4cc] px-3 py-2.5 text-sm outline-none focus:border-[#9b8251] focus:ring-2 focus:ring-[#9b8251]/15"
          />
        </div>
        <Select
          label="Category"
          placeholder="Select Category"
          options={[
            { label: 'Women', value: 'Women' }, { label: 'Men', value: 'Men' }, { label: 'Bags', value: 'Bags' }, { label: 'Shoes', value: 'Shoes' }, { label: 'Accessories', value: 'Accessories' }, { label: 'Jewellery', value: 'Jewellery' }, { label: 'Fragrance', value: 'Fragrance' }, { label: 'Home', value: 'Home' }, { label: 'Kids', value: 'Kids' },
          ]}
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        />
        <Input
          label="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <Input
          label="Stock"
          type="number"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          required
        />
        <Input
          label="SKU"
          value={form.sku}
          onChange={(e) => setForm({ ...form, sku: e.target.value })}
          required
        />
        
        {/* Simple File Input placeholder */}
        <div className="flex flex-col gap-2">
          <label className="admin-label">Product Image</label>
          <input type="file" className="text-xs text-[#6d6a63]" />
        </div>

        <div className="flex justify-end gap-3 border-t border-[#e4e2dc] pt-5">
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="admin-button-secondary"
          >
            Cancel
          </button>
          <Button type="submit">Save Product</Button>
        </div>
      </form>
    </div>
  );
}
