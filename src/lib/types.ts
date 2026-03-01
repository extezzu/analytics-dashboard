export interface KpiData {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
}

export interface SalesByCategoryPoint {
  category: string;
  sales: number;
}

export interface TrafficSourcePoint {
  source: string;
  value: number;
  fill: string;
}

export interface UserGrowthPoint {
  month: string;
  users: number;
  activeUsers: number;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'Active' | 'Inactive';
  lastActive: string;
  joined: string;
}

export interface DashboardResponse {
  kpis: KpiData[];
  revenueData: RevenueDataPoint[];
  salesByCategory: SalesByCategoryPoint[];
  trafficSources: TrafficSourcePoint[];
  userGrowth: UserGrowthPoint[];
}

export interface AnalyticsResponse {
  revenueData: RevenueDataPoint[];
  salesByCategory: SalesByCategoryPoint[];
  trafficSources: TrafficSourcePoint[];
  userGrowth: UserGrowthPoint[];
}

export interface UsersResponse {
  users: UserRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  key: string;
  direction: SortDirection;
}

export interface NavItem {
  title: string;
  href: string;
  icon: string;
}
