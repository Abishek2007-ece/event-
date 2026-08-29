import React from 'react';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { useAdminData } from '../../context/AdminDataContext';

export default function Categories() {
  const { categories, categoryRevenue, formatCurrency } = useAdminData();

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <p className="admin-kicker">Catalogue</p><h1 className="admin-title">Categories</h1><p className="admin-description">Create an intuitive structure for your product collection.</p>
        </div>
        <Button disabled>Add Category</Button>
      </div>

      {categories.length === 0 ? (
        <EmptyState message="No categories available." />
      ) : (
        <div className="admin-surface overflow-hidden"><div className="divide-y divide-[#e4e2dc]">{categories.map(category=>{const performance=categoryRevenue.find(item=>item.name===category.name); return <div className="grid grid-cols-[1fr_auto] gap-4 px-5 py-5 sm:grid-cols-[1fr_auto_auto]" key={category.name}><div><h2 className="font-serif text-xl">{category.name}</h2><p className="mt-1 text-[12px] text-[#6d6a63]">{category.subcategories.join(' · ')}</p></div><p className="hidden text-[13px] text-[#6d6a63] sm:block">{category.products} products</p><p className="text-right text-[13px] font-semibold">{formatCurrency(performance?.revenue || 0)}</p></div>})}</div></div>
      )}
    </div>
  );
}
