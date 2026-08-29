import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';
import Badge from '../../components/ui/Badge';
import { useAdminData } from '../../context/AdminDataContext';
import ProductImage from '../../components/ui/ProductImage';

export default function AdminOrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { orders, customers, products, formatCurrency } = useAdminData();
  const order = orders.find(item => item.id === id);
  const customer = order && customers.find(item => item.id === order.customerId);

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <p className="admin-kicker">Commerce / Orders</p><h1 className="admin-title">Order details</h1><p className="admin-description">Order ID: {id}</p>
        </div>
        <button
          onClick={() => navigate('/admin/orders')}
          className="admin-button-secondary"
        >
          Back to Orders
        </button>
      </div>

      {!order ? (
        <EmptyState message="No orders found." />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3"><section className="admin-surface lg:col-span-2"><div className="admin-section-head"><div><h2 className="admin-section-title">Items</h2><p className="mt-1 text-[12px] text-[#6d6a63]">{customer?.name} · {customer?.email}</p></div><Badge variant={order.orderStatus==='delivered'?'success':'warning'}>{order.orderStatus}</Badge></div><div className="mt-4 divide-y divide-[#e4e2dc]">{order.items.map(item=>{const product=products.find(p=>p.id===item.productId);return <div className="flex justify-between px-5 py-4 text-[13px] sm:px-6" key={item.productId}><div className="flex items-center gap-3"><ProductImage src={product?.images[0]} alt={product?.name || ''} className="h-[54px] w-11 rounded-[3px]"/><div><p className="font-semibold">{product?.name}</p><p className="mt-1 text-[#6d6a63]">{item.quantity} × {formatCurrency(item.price)}</p></div></div><p>{formatCurrency(item.quantity*item.price)}</p></div>})}</div><div className="ml-auto max-w-xs space-y-2 px-5 py-5 text-[13px] sm:px-6">{[['Subtotal',order.subtotal],['Discount',-order.discount],['Tax',order.tax],['Shipping',order.shipping],['Total',order.total]].map(([label,value])=><div className={`flex justify-between ${label==='Total'?'border-t border-[#e4e2dc] pt-3 font-semibold':''}`} key={label}><span>{label}</span><span>{formatCurrency(value)}</span></div>)}</div></section><aside className="admin-surface p-5"><p className="admin-kicker">Payment</p><p className="mt-3 text-[13px] font-semibold">{order.paymentMethod}</p><p className="mt-1 text-[12px] text-[#6d6a63]">{order.paymentStatus}</p><p className="admin-kicker mt-8">Delivery</p><p className="mt-3 text-[13px] leading-6">{order.shippingAddress}</p><p className="admin-kicker mt-8">Timeline</p>{['Order placed','Payment confirmed','Processing','Packed','Shipped','Delivered'].map((step,index)=><div className="mt-4 flex gap-3 text-[12px]" key={step}><span className={`mt-1 h-2 w-2 rounded-full ${index<4?'bg-[#171714]':'bg-[#d7d4cc]'}`}/><span>{step}</span></div>)}</aside></div>
      )}
    </div>
  );
}
