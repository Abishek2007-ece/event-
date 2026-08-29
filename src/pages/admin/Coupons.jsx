import React, { useState } from 'react';
import EmptyState from '../../components/ui/EmptyState'; import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { useAdminData } from '../../context/AdminDataContext'; import { statusStyle } from '../../data/mockStore';

export default function Coupons() {
  const { coupons } = useAdminData(); const [filter,setFilter]=useState('All'); const rows=coupons.filter(coupon=>filter==='All'||coupon.status===filter);

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <p className="admin-kicker">Commerce</p><h1 className="admin-title">Coupons</h1><p className="admin-description">Plan refined, measured incentives for your customers.</p>
        </div>
        <Button disabled>Create Coupon</Button>
      </div>

      <div className="flex gap-2"><select className="admin-field max-w-40" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Active</option><option>Scheduled</option><option>Expired</option><option>Disabled</option></select></div>{rows.length === 0 ? (
        <EmptyState message="No coupons available." />
      ) : (
        <div className="admin-surface overflow-x-auto"><table className="min-w-full text-left text-[13px]"><thead className="border-b border-[#e4e2dc] bg-[#f1f0ec]/50 text-[11px] uppercase tracking-[.1em] text-[#6d6a63]"><tr><th className="px-5 py-4">Code</th><th className="px-4 py-4">Offer</th><th className="px-4 py-4">Usage</th><th className="px-4 py-4">Ends</th><th className="px-5 py-4">Status</th></tr></thead><tbody>{rows.map(coupon=><tr className="border-b border-[#e4e2dc] last:border-0" key={coupon.id}><td className="px-5 py-4 font-semibold tracking-[.06em]">{coupon.code}</td><td className="px-4 py-4"><p>{coupon.type==='percentage' ? `${coupon.value}% off` : `₹${coupon.value.toLocaleString('en-IN')} off`}</p><p className="mt-1 text-[11px] text-[#6d6a63]">{coupon.description}</p></td><td className="px-4 py-4">{coupon.usedCount} / {coupon.usageLimit}</td><td className="px-4 py-4 text-[#6d6a63]">{new Date(coupon.endDate).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</td><td className="px-5 py-4"><Badge variant={statusStyle(coupon.status)}>{coupon.status}</Badge></td></tr>)}</tbody></table></div>
      )}
    </div>
  );
}
