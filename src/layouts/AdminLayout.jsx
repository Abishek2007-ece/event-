import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import AdminHeader from '../components/admin/AdminHeader';
import { useAdminData } from '../context/AdminDataContext';

export default function AdminLayout() {
  const { toast, clearToast } = useAdminData();
  return (
    <div className="admin-shell flex">
      <Sidebar />
      <div className="admin-main flex flex-col">
        <AdminHeader />
        <main className="admin-content flex-1">
          <Outlet />
        </main>
        {toast && <button onClick={clearToast} className="fixed bottom-6 right-6 z-50 border border-[#d7d4cc] bg-[#171714] px-5 py-4 text-left text-[13px] text-white shadow-lg">{toast}</button>}
      </div>
    </div>
  );
}
