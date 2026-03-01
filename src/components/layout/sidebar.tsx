'use client';

import { ReactElement } from 'react';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard, BarChart3, Users, Settings,
  ChevronLeft, ChevronRight, X, Activity,
} from 'lucide-react';

import { NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

const ICON_MAP: Record<string, ReactElement> = {
  LayoutDashboard: <LayoutDashboard size={20} />,
  BarChart3: <BarChart3 size={20} />,
  Users: <Users size={20} />,
  Settings: <Settings size={20} />,
};

export function Sidebar({ isOpen, isCollapsed, onClose, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 flex flex-col',
          isCollapsed ? 'w-16' : 'w-64',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:translate-x-0 lg:static'
        )}
        aria-label="Sidebar navigation"
      >
        <SidebarBrand isCollapsed={isCollapsed} onClose={onClose} />

        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400'
                        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="shrink-0">{ICON_MAP[item.icon]}</span>
                    {!isCollapsed && <span className="truncate">{item.title}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:flex p-3 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={onToggleCollapse}
            className="flex items-center justify-center w-full py-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </aside>
    </>
  );
}

interface SidebarBrandProps {
  isCollapsed: boolean;
  onClose: () => void;
}

function SidebarBrand({ isCollapsed, onClose }: SidebarBrandProps) {
  return (
    <div className="flex items-center gap-3 px-4 h-16 border-b border-gray-200 dark:border-gray-800">
      <Activity size={24} className="text-indigo-500 shrink-0" />
      {!isCollapsed && (
        <span className="text-lg font-semibold text-gray-900 dark:text-white truncate">
          Analytics
        </span>
      )}
      <button
        onClick={onClose}
        className="ml-auto lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        aria-label="Close sidebar"
      >
        <X size={20} />
      </button>
    </div>
  );
}
