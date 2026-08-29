import React, { useState } from 'react';
import { Search } from 'lucide-react';
import EmptyState from '../../components/ui/EmptyState'; import Badge from '../../components/ui/Badge';
import { useAdminData } from '../../context/AdminDataContext';

export default function Customers() {
  const { customers, formatCurrency } = useAdminData(); const [query,setQuery] = useState(''); const rows=customers.filter(customer=>`${customer.name} ${customer.email}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="admin-page">
      <div>
        <p className="admin-kicker">Clients</p><h1 className="admin-title">Customers</h1><p className="admin-description">A considered overview of your customer relationships.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[['Total customers',customers.length],['New this month',customers.filter(c=>c.joinedDate.startsWith('2026-08')).length],['Returning',customers.filter(c=>c.ordersCount>1).length],['VIP clients',customers.filter(c=>c.tier==='VIP').length]].map(([label,value])=><div className="admin-surface p-4" key={label}><p className="admin-kicker">{label}</p><p className="mt-3 font-serif text-3xl">{value}</p></div>)}</div><label className="admin-field flex max-w-sm items-center gap-2"><Search size={16}/><input className="w-full bg-transparent outline-none" placeholder="Search clients" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      {rows.length === 0 ? (
        <EmptyState message="No customers available." />
      ) : (
        <div className="admin-surface overflow-x-auto"><table className="min-w-full text-left text-[13px]"><thead className="border-b border-[#e4e2dc] bg-[#f1f0ec]/50 text-[11px] uppercase tracking-[.1em] text-[#6d6a63]"><tr><th className="px-5 py-4">Customer</th><th className="px-4 py-4">Orders</th><th className="px-4 py-4 text-right">Total spent</th><th className="px-4 py-4">Last order</th><th className="px-5 py-4">Tier</th></tr></thead><tbody>{rows.map(customer=><tr className="border-b border-[#e4e2dc] last:border-0" key={customer.id}><td className="px-5 py-4"><p className="font-semibold">{customer.name}</p><p className="mt-1 text-[11px] text-[#6d6a63]">{customer.email}</p></td><td className="px-4 py-4">{customer.ordersCount}</td><td className="px-4 py-4 text-right">{formatCurrency(customer.totalSpent)}</td><td className="px-4 py-4 text-[#6d6a63]">{customer.lastOrderDate ? new Date(customer.lastOrderDate).toLocaleDateString('en-IN',{day:'numeric',month:'short'}) : '—'}</td><td className="px-5 py-4"><Badge variant={customer.tier==='VIP'?'brand':customer.tier==='Gold'?'warning':'neutral'}>{customer.tier}</Badge></td></tr>)}</tbody></table></div>
      )}
    </div>
  );
}
