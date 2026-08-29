import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import EmptyState from '../../components/ui/EmptyState'; import Badge from '../../components/ui/Badge';
import { useAdminData } from '../../context/AdminDataContext'; import { statusStyle } from '../../data/mockStore';

export default function Inventory() {
  const { inventory, formatCurrency } = useAdminData(); const [query,setQuery]=useState(''); const [filter,setFilter]=useState('All');
  const rows=useMemo(()=>inventory.filter(item=>(filter==='All'||item.status===filter)&&`${item.name} ${item.sku}`.toLowerCase().includes(query.toLowerCase())),[inventory,query,filter]);
  const value=inventory.reduce((sum,item)=>sum+item.available*item.price,0);

  return (
    <div className="admin-page">
      <div>
        <p className="admin-kicker">Catalogue</p><h1 className="admin-title">Inventory</h1><p className="admin-description">Maintain a clear view of stock across your collection.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[['Inventory value',formatCurrency(value)],['Total units',inventory.reduce((s,i)=>s+i.available,0)],['Low stock',inventory.filter(i=>i.status==='Low Stock').length],['Out of stock',inventory.filter(i=>i.status==='Out of Stock').length]].map(([label,amount])=><div className="admin-surface p-4" key={label}><p className="admin-kicker">{label}</p><p className="mt-3 font-serif text-2xl">{amount}</p></div>)}</div><div className="flex flex-col gap-3 md:flex-row"><label className="admin-field flex max-w-sm items-center gap-2"><Search size={16}/><input className="w-full bg-transparent outline-none" placeholder="Search product or SKU" value={query} onChange={e=>setQuery(e.target.value)}/></label><select className="admin-field md:w-44" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>In Stock</option><option>Low Stock</option><option>Out of Stock</option></select></div>
      {rows.length === 0 ? (
        <EmptyState message="No products available." />
      ) : (
        <div className="admin-surface overflow-x-auto"><table className="min-w-full text-left text-[13px]"><thead className="border-b border-[#e4e2dc] bg-[#f1f0ec]/50 text-[11px] uppercase tracking-[.1em] text-[#6d6a63]"><tr><th className="px-5 py-4">Product</th><th className="px-4 py-4">Warehouse</th><th className="px-4 py-4 text-right">Available</th><th className="px-4 py-4 text-right">Reserved</th><th className="px-4 py-4">Status</th></tr></thead><tbody>{rows.map(item=><tr className="border-b border-[#e4e2dc] last:border-0" key={item.id}><td className="px-5 py-4"><p className="font-semibold">{item.name}</p><p className="mt-1 text-[11px] text-[#6d6a63]">{item.sku}</p></td><td className="px-4 py-4 text-[#6d6a63]">{item.warehouse}</td><td className="px-4 py-4 text-right">{item.available}</td><td className="px-4 py-4 text-right">{item.reserved}</td><td className="px-4 py-4"><Badge variant={statusStyle(item.status)}>{item.status}</Badge></td></tr>)}</tbody></table></div>
      )}
    </div>
  );
}
