'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { KpiCard } from '@/components/ui/kpi-card';
import { KpiCardSkeleton, ChartSkeleton } from '@/components/ui/skeleton';
import { RevenueLineChart } from '@/components/charts/line-chart';
import { SalesBarChart } from '@/components/charts/bar-chart';
import { TrafficPieChart } from '@/components/charts/pie-chart';
import { UserGrowthAreaChart } from '@/components/charts/area-chart';
import { useFetch } from '@/hooks/use-fetch';
import { DashboardResponse } from '@/lib/types';

export default function DashboardPage() {
  const { data, isLoading } = useFetch<DashboardResponse>('/api/dashboard');

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <KpiCardSkeleton key={i} />)
          : data?.kpis.map((kpi) => <KpiCard key={kpi.title} data={kpi} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {isLoading ? (
          <>
            <ChartSkeleton />
            <ChartSkeleton />
            <ChartSkeleton />
            <ChartSkeleton />
          </>
        ) : data ? (
          <>
            <RevenueLineChart data={data.revenueData} />
            <SalesBarChart data={data.salesByCategory} />
            <TrafficPieChart data={data.trafficSources} />
            <UserGrowthAreaChart data={data.userGrowth} />
          </>
        ) : null}
      </div>
    </DashboardLayout>
  );
}
