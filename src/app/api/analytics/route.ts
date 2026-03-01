import { NextResponse } from 'next/server';
import {
  MOCK_REVENUE_DATA,
  MOCK_SALES_BY_CATEGORY,
  MOCK_TRAFFIC_SOURCES,
  MOCK_USER_GROWTH,
} from '@/lib/mock-data';
import { AnalyticsResponse } from '@/lib/types';

export async function GET(): Promise<NextResponse<AnalyticsResponse>> {
  const data: AnalyticsResponse = {
    revenueData: MOCK_REVENUE_DATA,
    salesByCategory: MOCK_SALES_BY_CATEGORY,
    trafficSources: MOCK_TRAFFIC_SOURCES,
    userGrowth: MOCK_USER_GROWTH,
  };

  return NextResponse.json(data);
}
