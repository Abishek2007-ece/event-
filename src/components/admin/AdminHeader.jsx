import React from 'react';
import { Bell, ChevronDown, Search } from 'lucide-react';

export default function AdminHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-[#e4e2dc] bg-white px-4 sm:px-6 lg:px-10">
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d6a63]">Operations / Admin</span>
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <label className="hidden h-10 w-56 items-center gap-2 border border-[#e4e2dc] px-3 text-[#6d6a63] md:flex">
          <Search size={16} strokeWidth={1.7} />
          <input type="text" placeholder="Search" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#96928a]" readOnly />
          <kbd className="text-[10px] text-[#96928a]">⌘ K</kbd>
        </label>
        <button type="button" aria-label="Notifications" className="grid h-9 w-9 place-items-center text-[#393832] transition-colors hover:bg-[#f1f0ec]"><Bell size={18} strokeWidth={1.7} /></button>
        <button type="button" className="flex items-center gap-2 text-left">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#171714] text-[11px] font-semibold text-white">SA</span>
          <span className="hidden text-[12px] font-semibold text-[#393832] sm:block">System Admin</span>
          <ChevronDown size={14} className="hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
