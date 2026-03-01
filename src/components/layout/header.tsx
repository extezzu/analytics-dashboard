'use client';

import { Menu, User } from 'lucide-react';

import { Breadcrumbs } from './breadcrumbs';
import { ThemeToggle } from '@/components/ui/theme-toggle';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 h-16 px-4 sm:px-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <button
        onClick={onMenuClick}
        className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>

      <div className="flex-1">
        <Breadcrumbs />
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400">
          <User size={16} />
        </div>
      </div>
    </header>
  );
}
