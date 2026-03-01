'use client';

import { ReactElement } from 'react';

import { TrendingUp, TrendingDown, DollarSign, Users, Clock } from 'lucide-react';

import { KpiData } from '@/lib/types';
import { cn, formatPercentage } from '@/lib/utils';

interface KpiCardProps {
  data: KpiData;
}

const ICON_MAP: Record<string, ReactElement> = {
  DollarSign: <DollarSign size={20} />,
  Users: <Users size={20} />,
  TrendingUp: <TrendingUp size={20} />,
  Clock: <Clock size={20} />,
};

export function KpiCard({ data }: KpiCardProps) {
  const isPositive = data.change >= 0;

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {data.title}
        </span>
        <span className="text-gray-400 dark:text-gray-600">
          {ICON_MAP[data.icon]}
        </span>
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
        {data.value}
      </div>
      <div className="flex items-center gap-1 text-sm">
        {isPositive ? (
          <TrendingUp size={14} className="text-green-500" />
        ) : (
          <TrendingDown size={14} className="text-red-500" />
        )}
        <span className={cn('font-medium', isPositive ? 'text-green-500' : 'text-red-500')}>
          {formatPercentage(data.change)}
        </span>
        <span className="text-gray-500 dark:text-gray-400">{data.changeLabel}</span>
      </div>
    </div>
  );
}
