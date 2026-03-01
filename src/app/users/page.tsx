'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { DataTable } from '@/components/ui/data-table';
import { TableSkeleton } from '@/components/ui/skeleton';
import { useFetch } from '@/hooks/use-fetch';
import { UsersResponse } from '@/lib/types';

export default function UsersPage() {
  const { data, isLoading } = useFetch<UsersResponse>('/api/users?page=1&pageSize=50');

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Users
      </h1>

      {isLoading ? <TableSkeleton /> : data ? <DataTable data={data.users} /> : null}
    </DashboardLayout>
  );
}
