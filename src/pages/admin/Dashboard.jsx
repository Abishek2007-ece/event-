import React from 'react';
import Badge from '../../components/ui/Badge';
import { useAdminData } from '../../context/AdminDataContext';
import ProductImage from '../../components/ui/ProductImage';

export default function Dashboard() {
  const { revenue, successful, customers, products, inventory, orders, productPerformance, formatCurrency } = useAdminData();
  const kpis = [
    { label: 'Total revenue', value: formatCurrency(revenue), note: '+12.4% vs previous period' },
    { label: 'Orders placed', value: successful.length, note: '6 orders in progress' },
    { label: 'Client profiles', value: customers.length, note: `${customers.filter(c => c.tier === 'VIP').length} private clients` },
    { label: 'Active products', value: products.filter(p => p.status === 'active').length, note: `${inventory.filter(p => p.status !== 'In Stock').length} require attention` },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <p className="admin-kicker">Overview</p>
          <h1 className="admin-title">Dashboard</h1>
          <p className="admin-description">A measured view of your store’s performance and current activity.</p>
        </div>
        <p className="admin-kicker pb-1">Updated just now</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="admin-surface p-5 sm:p-6">
            <span className="admin-kicker">{kpi.label}</span>
            <span className="mt-4 block font-serif text-4xl leading-none tracking-[-0.03em] text-[#171714]">{kpi.value}</span>
            <span className="mt-4 block text-[12px] text-[#6d6a63]">{kpi.note}</span>
          </div>
        ))}
      </div>

      {/* Charts visualization */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="admin-surface min-h-[300px]">
          <div className="admin-section-head">
            <div><h2 className="admin-section-title">Revenue</h2><p className="mt-1 text-[12px] text-[#6d6a63]">Sales volume over the selected period.</p></div>
            <span className="admin-kicker">This month</span>
          </div>
          <div className="mx-5 mt-6 flex h-44 items-end gap-3 border-b border-[#e4e2dc] px-2 sm:mx-6">
            {[42, 63, 48, 77, 56, 84, 72].map((value, index) => <div className="flex flex-1 flex-col items-center gap-2" key={index}><div className="w-full bg-[#171714]" style={{ height: `${value * 1.45}px` }} /><span className="text-[10px] text-[#6d6a63]">{['M','T','W','T','F','S','S'][index]}</span></div>)}
          </div>
        </section>

        <section className="admin-surface min-h-[300px]">
          <div className="admin-section-head">
            <div><h2 className="admin-section-title">Order activity</h2><p className="mt-1 text-[12px] text-[#6d6a63]">A clear record of recent customer orders.</p></div>
            <span className="admin-kicker">Last 30 days</span>
          </div>
          <div className="mt-4 divide-y divide-[#e4e2dc]">
            {orders.slice(0, 5).map(order => { const customer = customers.find(item => item.id === order.customerId); return <div className="flex items-center justify-between gap-3 px-5 py-3 text-[13px] sm:px-6" key={order.id}><div><p className="font-semibold">{order.orderNumber} <span className="font-normal text-[#6d6a63]">— {customer?.name}</span></p><p className="mt-1 text-[11px] text-[#6d6a63]">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p></div><div className="text-right"><p>{formatCurrency(order.total)}</p><Badge className="mt-1" variant={order.orderStatus === 'delivered' ? 'success' : order.orderStatus === 'cancelled' ? 'danger' : 'warning'}>{order.orderStatus}</Badge></div></div> })}
          </div>
        </section>
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="admin-surface xl:col-span-2"><div className="admin-section-head"><div><h2 className="admin-section-title">Top products</h2><p className="mt-1 text-[12px] text-[#6d6a63]">Ranked by realised revenue.</p></div></div><div className="mt-4 divide-y divide-[#e4e2dc]">{productPerformance.slice(0,5).map(product => <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-5 px-5 py-3 text-[13px] sm:px-6" key={product.id}><span className="flex min-w-0 items-center gap-3"><ProductImage src={product.images[0]} alt={product.name} className="h-10 w-8 shrink-0 rounded-[3px]"/><span className="truncate font-medium">{product.name}</span></span><span className="text-[#6d6a63]">{product.units} sold</span><span>{formatCurrency(product.revenue)}</span></div>)}</div></section>
        <section className="admin-surface"><div className="admin-section-head"><div><h2 className="admin-section-title">Stock alerts</h2><p className="mt-1 text-[12px] text-[#6d6a63]">Items needing review.</p></div></div><div className="mt-4 divide-y divide-[#e4e2dc]">{inventory.filter(item => item.status !== 'In Stock').slice(0,4).map(item => <div className="flex items-center justify-between px-5 py-3 text-[13px]" key={item.id}><span className="max-w-[180px] truncate">{item.name}</span><Badge variant={item.status === 'Out of Stock' ? 'danger' : 'warning'}>{item.stock} left</Badge></div>)}</div></section>
      </div>
    </div>
  );
}
