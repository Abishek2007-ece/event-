import React from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart3, Boxes, FolderTree, LayoutDashboard, PackagePlus, ReceiptText, Settings, ShoppingBag, Tag, Users } from 'lucide-react';

export default function Sidebar() {
  const adminLinks = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Products', path: '/admin/products', icon: ShoppingBag },
    { label: 'Add Product', path: '/admin/products/new', icon: PackagePlus },
    { label: 'Categories', path: '/admin/categories', icon: FolderTree },
    { label: 'Orders', path: '/admin/orders', icon: ReceiptText },
    { label: 'Customers', path: '/admin/customers', icon: Users },
    { label: 'Inventory', path: '/admin/inventory', icon: Boxes },
    { label: 'Coupons', path: '/admin/coupons', icon: Tag },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-[#171714] py-7 text-[#f7f6f2] lg:flex">
      <div className="mb-10 px-6">
        <span className="font-serif text-2xl tracking-[0.18em]">VEYORA</span>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b7b3a9]">Admin Studio</p>
      </div>
      <nav className="flex flex-col gap-1 px-3 text-[12px] font-medium">
        {adminLinks.map((link) => (
          <NavLink
            key={link.label}
            to={link.path}
            className={({ isActive }) =>
              `flex h-10 items-center gap-3 rounded-[4px] px-3 transition-colors ${
                isActive ? 'bg-[#f1f0ec] text-[#171714]' : 'text-[#c7c3ba] hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <link.icon size={16} strokeWidth={1.6} />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
