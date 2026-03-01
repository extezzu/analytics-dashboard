'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { ChartSkeleton } from '@/components/ui/skeleton';
import { RevenueLineChart } from '@/components/charts/line-chart';
import { SalesBarChart } from '@/components/charts/bar-chart';
import { TrafficPieChart } from '@/components/charts/pie-chart';
import { UserGrowthAreaChart } from '@/components/charts/area-chart';
import { useFetch } from '@/hooks/use-fetch';
import { AnalyticsResponse } from '@/lib/types';

export default function AnalyticsPage() {
  const { data, isLoading } = useFetch<AnalyticsResponse>('/api/analytics');

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Analytics
      </h1>

      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      ) : data ? (
        <div className="space-y-6">
          <RevenueLineChart data={data.revenueData} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SalesBarChart data={data.salesByCategory} />
            <TrafficPieChart data={data.trafficSources} />
          </div>
          <UserGrowthAreaChart data={data.userGrowth} />
        </div>
      ) : null}
    </DashboardLayout>
  );
}
