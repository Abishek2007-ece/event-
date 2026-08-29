import React from 'react';
import { useAdminData } from '../../context/AdminDataContext';

export default function Analytics() {
  const { revenue, successful, customers, categoryRevenue, productPerformance, formatCurrency } = useAdminData();
  const aov = successful.length ? revenue / successful.length : 0; const repeat = customers.filter(customer => customer.ordersCount > 1).length;
  return (
    <div className="admin-page">
      <div>
        <p className="admin-kicker">Intelligence</p><h1 className="admin-title">Analytics</h1><p className="admin-description">A concise view of sales performance and customer behaviour.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{[['Total revenue',formatCurrency(revenue)],['Total orders',successful.length],['Average order',formatCurrency(aov)],['Repeat clients',`${Math.round(repeat/customers.length*100)}%`]].map(([label,value])=><div className="admin-surface p-5" key={label}><p className="admin-kicker">{label}</p><p className="mt-4 font-serif text-3xl tracking-[-.03em]">{value}</p></div>)}</div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2"><section className="admin-surface"><div className="admin-section-head"><div><h2 className="admin-section-title">Category revenue</h2><p className="mt-1 text-[12px] text-[#6d6a63]">Sales contribution by catalogue family.</p></div></div><div className="p-5 pt-4 sm:p-6 sm:pt-4">{categoryRevenue.slice(0,6).map(category=>{const share=revenue ? category.revenue/revenue*100:0;return <div className="mb-4" key={category.name}><div className="mb-2 flex justify-between text-[13px]"><span>{category.name}</span><span>{formatCurrency(category.revenue)}</span></div><div className="h-1.5 bg-[#f1f0ec]"><div className="h-full bg-[#171714]" style={{width:`${share}%`}}/></div></div>})}</div></section><section className="admin-surface"><div className="admin-section-head"><div><h2 className="admin-section-title">Product performance</h2><p className="mt-1 text-[12px] text-[#6d6a63]">Top pieces by completed order revenue.</p></div></div><div className="mt-4 divide-y divide-[#e4e2dc]">{productPerformance.slice(0,6).map(product=><div className="flex justify-between gap-4 px-5 py-3 text-[13px] sm:px-6" key={product.id}><div className="min-w-0"><p className="truncate font-medium">{product.name}</p><p className="mt-1 text-[11px] text-[#6d6a63]">{product.units} units sold</p></div><p>{formatCurrency(product.revenue)}</p></div>)}</div></section></div>
    </div>
  );
}
