import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { useAdminData } from '../../context/AdminDataContext';
import { statusStyle } from '../../data/mockStore';
import ProductImage from '../../components/ui/ProductImage';

export default function Products() {
  const navigate = useNavigate();
  const { products, inventory, formatCurrency } = useAdminData();
  const [query, setQuery] = useState(''); const [category, setCategory] = useState('All'); const [status, setStatus] = useState('All');
  const filtered = useMemo(() => products.filter(product => (category === 'All' || product.category === category) && (status === 'All' || product.status === status) && `${product.name} ${product.sku}`.toLowerCase().includes(query.toLowerCase())), [products, query, category, status]);

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <p className="admin-kicker">Catalogue</p>
          <h1 className="admin-title">Products</h1>
          <p className="admin-description">Manage your collection, pricing, visibility and inventory.</p>
        </div>
        <Button onClick={() => navigate('/admin/products/new')}>Add Product</Button>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <label className="admin-field flex items-center gap-2 md:max-w-sm"><Search size={16}/><input className="w-full bg-transparent outline-none" placeholder="Search products or SKU" value={query} onChange={e => setQuery(e.target.value)} /></label>
        <select className="admin-field md:w-44" value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{[...new Set(products.map(product => product.category))].map(value => <option key={value}>{value}</option>)}</select>
        <select className="admin-field md:w-36" value={status} onChange={e => setStatus(e.target.value)}><option>All</option><option>active</option><option>draft</option><option>archived</option></select>
      </div>
      {filtered.length === 0 ? (
        <EmptyState
          message="No products available."
          ctaText="Add Product"
          onCtaClick={() => navigate('/admin/products/new')}
        />
      ) : (
        <div className="admin-surface overflow-hidden">
          <table className="min-w-full text-left text-[13px]">
            <thead className="border-b border-[#e4e2dc] bg-[#f1f0ec]/50 text-[11px] font-semibold uppercase tracking-[.1em] text-[#6d6a63]">
              <tr>
                <th className="px-5 py-4">Product</th><th className="px-4 py-4">Category</th><th className="px-4 py-4 text-right">Price</th><th className="px-4 py-4">Stock</th><th className="px-4 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(product => { const stock = inventory.find(item => item.id === product.id); return <tr className="border-b border-[#e4e2dc] last:border-0 hover:bg-[#f7f6f2]" key={product.id}><td className="px-5 py-3"><div className="flex items-center gap-3"><ProductImage src={product.images[0]} alt={product.name} className="h-[54px] w-11 rounded-[3px]"/><div><p className="max-w-[220px] truncate font-semibold">{product.name}</p><p className="mt-1 text-[11px] text-[#6d6a63]">{product.sku}</p></div></div></td><td className="px-4 py-3 text-[#6d6a63]">{product.category}</td><td className="px-4 py-3 text-right">{formatCurrency(product.price)}</td><td className="px-4 py-3"><Badge variant={statusStyle(stock.status)}>{stock.status}</Badge></td><td className="px-4 py-3"><Badge variant={statusStyle(product.status)}>{product.status}</Badge></td><td className="px-5 py-3 text-right"><button onClick={() => navigate(`/admin/products/${product.id}/edit`)} className="text-[12px] font-semibold underline underline-offset-4">Edit</button></td></tr> })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
