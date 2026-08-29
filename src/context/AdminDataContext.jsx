import React, { createContext, useContext, useMemo, useState } from 'react';
import { products as initialProducts, orders, customers, categories, coupons, formatCurrency } from '../data/mockStore';

const AdminDataContext = createContext(null);
export function AdminDataProvider({ children }) {
  const [products, setProducts] = useState(initialProducts); const [toast, setToast] = useState('');
  const data = useMemo(() => {
    const successful = orders.filter(o => !['cancelled','refunded'].includes(o.orderStatus)); const revenue = successful.reduce((sum, o) => sum + o.total, 0);
    const inventory = products.map(p => ({ ...p, available: p.stock, reserved: Math.max(0, Math.floor(p.stock / 5)), damaged: p.stock ? p.id.charCodeAt(p.id.length - 1) % 2 : 0, total: p.stock + Math.max(0, Math.floor(p.stock / 5)), warehouse: p.category === 'Home' ? 'Delhi Atelier' : 'Mumbai Atelier', status: p.stock === 0 ? 'Out of Stock' : p.stock <= p.lowStockThreshold ? 'Low Stock' : 'In Stock' }));
    const customerRows = customers.map(c => { const cOrders = successful.filter(o => o.customerId === c.id); const spent = cOrders.reduce((s,o) => s + o.total, 0); return { ...c, ordersCount: cOrders.length, totalSpent: spent, lastOrderDate: cOrders[0]?.createdAt, tier: spent > 400000 ? 'VIP' : spent > 200000 ? 'Gold' : spent > 90000 ? 'Silver' : 'Standard' }; });
    const productPerformance = products.map(p => { const itemRows = successful.flatMap(o => o.items.filter(i => i.productId === p.id)); const units = itemRows.reduce((s,i) => s+i.quantity,0); return { ...p, units, revenue: itemRows.reduce((s,i)=>s+i.quantity*i.price,0) }; }).sort((a,b)=>b.revenue-a.revenue);
    const categoryRevenue = categories.map(c => ({ ...c, revenue: productPerformance.filter(p => p.category === c.name).reduce((s,p) => s+p.revenue,0) })).sort((a,b)=>b.revenue-a.revenue);
    return { products, orders, customers: customerRows, categories, coupons, inventory, revenue, successful, productPerformance, categoryRevenue, formatCurrency,
      addProduct: payload => { const id = `product-${String(products.length + 1).padStart(3,'0')}`; setProducts(current => [...current, { ...initialProducts[0], ...payload, id, sku: payload.sku || `VEY-NEW-${String(current.length + 1).padStart(3,'0')}`, stock: Number(payload.stock || 0), price: Number(payload.price || 0), status: payload.status || 'active', images: initialProducts[0].images }]); setToast('Product created successfully.'); },
      updateProduct: (id, payload) => { setProducts(current => current.map(p => p.id === id ? { ...p, ...payload, stock: Number(payload.stock), price: Number(payload.price) } : p)); setToast('Product updated successfully.'); }, clearToast: () => setToast('') };
  }, [products]);
  return <AdminDataContext.Provider value={{ ...data, toast }}>{children}</AdminDataContext.Provider>;
}
export const useAdminData = () => useContext(AdminDataContext);
