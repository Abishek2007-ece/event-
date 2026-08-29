import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import EmptyState from '../../components/ui/EmptyState'; import Badge from '../../components/ui/Badge';
import { useAdminData } from '../../context/AdminDataContext';

export default function Orders() {
  const navigate = useNavigate(); const { orders, customers, formatCurrency } = useAdminData(); const [query,setQuery] = useState(''); const [filter,setFilter] = useState('All');
  const rows = useMemo(() => orders.filter(order => { const customer=customers.find(item=>item.id===order.customerId); return (filter==='All'||order.orderStatus===filter)&&`${order.orderNumber} ${customer?.name} ${customer?.email}`.toLowerCase().includes(query.toLowerCase()); }), [orders,customers,query,filter]);

  return (
    <div className="admin-page">
      <div>
        <p className="admin-kicker">Commerce</p><h1 className="admin-title">Orders</h1><p className="admin-description">Track each purchase from placement through fulfilment.</p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row"><label className="admin-field flex items-center gap-2 md:max-w-sm"><Search size={16}/><input className="w-full bg-transparent outline-none" placeholder="Search order, customer or email" value={query} onChange={e=>setQuery(e.target.value)}/></label><select className="admin-field md:w-40" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option>{['pending','processing','packed','shipped','delivered','cancelled','refunded'].map(value=><option key={value}>{value}</option>)}</select></div>
      {rows.length === 0 ? (
        <EmptyState message="No orders found." />
      ) : (
        <div className="admin-surface overflow-hidden">
          <table className="min-w-full text-left text-[13px]">
            <thead className="border-b border-[#e4e2dc] bg-[#f1f0ec]/50 text-[11px] font-semibold uppercase tracking-[.1em] text-[#6d6a63]">
              <tr>
                <th className="px-5 py-4">Order</th><th className="px-4 py-4">Customer</th><th className="px-4 py-4">Date</th><th className="px-4 py-4 text-right">Total</th><th className="px-4 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(order=>{const customer=customers.find(item=>item.id===order.customerId); const variant=order.orderStatus==='delivered'?'success':order.orderStatus==='cancelled'||order.orderStatus==='refunded'?'danger':order.orderStatus==='shipped'?'brand':'warning'; return <tr className="border-b border-[#e4e2dc] last:border-0 hover:bg-[#f7f6f2]" key={order.id}><td className="px-5 py-4 font-semibold">{order.orderNumber}</td><td className="px-4 py-4"><p>{customer?.name}</p><p className="mt-1 text-[11px] text-[#6d6a63]">{customer?.email}</p></td><td className="px-4 py-4 text-[#6d6a63]">{new Date(order.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</td><td className="px-4 py-4 text-right">{formatCurrency(order.total)}</td><td className="px-4 py-4"><Badge variant={variant}>{order.orderStatus}</Badge></td><td className="px-5 py-4 text-right"><button onClick={()=>navigate(`/admin/orders/${order.id}`)} className="text-[12px] font-semibold underline underline-offset-4">View</button></td></tr>})}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
