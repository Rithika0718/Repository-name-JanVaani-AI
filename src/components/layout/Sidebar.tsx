'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/lib/context';
import {
  LayoutDashboard,
  Map,
  Lightbulb,
  ClipboardList,
  MessageSquareText,
  FileText,
  Settings,
  Send,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Map Intelligence', href: '/map', icon: Map },
  { label: 'AI Recommendations', href: '/recommendations', icon: Lightbulb, badge: 8 },
  { label: 'Development Planner', href: '/planner', icon: ClipboardList },
  { label: 'AI Copilot', href: '/copilot', icon: MessageSquareText },
  { label: 'Reports', href: '/reports', icon: FileText },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar, user } = useApp();

  return (
    <aside
      className={`sidebar fixed top-0 left-0 h-screen flex flex-col ${sidebarCollapsed ? 'collapsed' : ''}`}
    >
      {/* Logo */}
      <div className="px-5 py-5 flex items-center gap-3 border-b border-[var(--border-primary)]">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--accent-amber)' }}>
          <Sparkles size={20} color="var(--text-inverse)" />
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <h1 className="text-[15px] font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              JanVaani AI
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
              Constituency Intelligence
            </p>
          </div>
        )}
      </div>

      {/* Citizen Submit Link */}
      <div className="px-3 pt-4 pb-2">
        <Link
          href="/submit"
          className="btn-primary w-full justify-center text-[13px]"
          style={{ padding: sidebarCollapsed ? '10px' : '10px 16px' }}
        >
          <Send size={16} />
          {!sidebarCollapsed && 'Citizen Portal'}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {!sidebarCollapsed && (
          <p className="text-[10px] font-semibold uppercase tracking-widest px-3 py-2" style={{ color: 'var(--text-muted)' }}>
            Platform
          </p>
        )}
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${isActive ? 'active' : ''}`}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span
                      className="text-[10px] font-bold rounded-full px-[7px] py-[1px]"
                      style={{
                        background: 'rgba(212, 149, 42, 0.15)',
                        color: 'var(--accent-amber)',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="px-3 pb-3 border-t border-[var(--border-primary)]">
        <div className="flex items-center gap-3 px-3 py-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[12px] font-bold"
            style={{
              background: 'var(--bg-tertiary)',
              color: 'var(--accent-amber)',
              border: '1px solid var(--border-primary)',
            }}
          >
            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden flex-1 min-w-0">
              <p className="text-[13px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                {user.name}
              </p>
              <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                {user.constituency} Constituency
              </p>
            </div>
          )}
          {!sidebarCollapsed && (
            <Link href="/" title="Logout">
              <LogOut size={16} style={{ color: 'var(--text-muted)' }} />
            </Link>
          )}
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={toggleSidebar}
          className="btn-ghost w-full justify-center"
          style={{ padding: '6px' }}
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!sidebarCollapsed && <span className="text-[12px]">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
