'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function SideNavBar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Overview', icon: 'dashboard', href: '/' },
    { name: 'Leads', icon: 'group', href: '/leads' },
    { name: 'Detail', icon: 'person_search', href: '/detail' },
    { name: 'Qualification', icon: 'assignment_turned_in', href: '/qualification' },
    { name: 'Scheduling', icon: 'calendar_month', href: '/scheduling' },
    { name: 'Follow-ups', icon: 'notifications_active', href: '/follow-ups' },
    { name: 'Tasks', icon: 'checklist', href: '/tasks' },
    { name: 'Handoffs', icon: 'sync_alt', href: '/handoffs' },
    { name: 'Exceptions', icon: 'report_problem', href: '/exceptions' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen flex flex-col z-40 bg-[#002046] dark:bg-slate-950 w-64 shadow-xl dark:shadow-none">
      <div className="px-6 py-8">
        <h1 className="text-xl font-bold tracking-tight text-white font-headline">Intake Intel</h1>
        <p className="text-[10px] uppercase tracking-widest text-[#87a0cd] mt-1 opacity-70">The Silent Orchestrator</p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-2 custom-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 mx-2 transition-all group ${
                isActive
                  ? 'bg-[#1B365D] text-white rounded-lg brightness-110 scale-[0.99] duration-150'
                  : 'text-slate-400 hover:text-white hover:bg-[#1B365D]/50 rounded-lg'
              }`}
            >
              <span className="material-symbols-outlined" data-icon={item.icon} style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>
                {item.icon}
              </span>
              <span className={`text-sm tracking-wide font-label ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5 space-y-1">
        <button className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl mb-4 transition-all">
          <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
          <span className="text-sm font-bold font-label">Add Lead</span>
        </button>
        <Link href="#" className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-white transition-colors mx-2 group">
          <span className="material-symbols-outlined" data-icon="settings">settings</span>
          <span className="text-sm font-medium font-label">Settings</span>
        </Link>
        <Link href="#" className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-white transition-colors mx-2 group">
          <span className="material-symbols-outlined" data-icon="help_outline">help_outline</span>
          <span className="text-sm font-medium font-label">Support</span>
        </Link>
      </div>
    </aside>
  );
}
