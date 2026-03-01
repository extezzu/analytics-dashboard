import {
  KpiData,
  RevenueDataPoint,
  SalesByCategoryPoint,
  TrafficSourcePoint,
  UserGrowthPoint,
  UserRecord,
} from './types';

export const MOCK_KPIS: KpiData[] = [
  { title: 'Total Revenue', value: '$45,231', change: 12.5, changeLabel: 'vs last month', icon: 'DollarSign' },
  { title: 'Active Users', value: '2,350', change: 8.2, changeLabel: 'vs last month', icon: 'Users' },
  { title: 'Conversion Rate', value: '3.24%', change: -2.1, changeLabel: 'vs last month', icon: 'TrendingUp' },
  { title: 'Avg. Session', value: '4m 32s', change: 5.7, changeLabel: 'vs last month', icon: 'Clock' },
];

export const MOCK_REVENUE_DATA: RevenueDataPoint[] = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 5000 },
  { month: 'Apr', revenue: 4500 },
  { month: 'May', revenue: 6000 },
  { month: 'Jun', revenue: 5500 },
  { month: 'Jul', revenue: 7000 },
  { month: 'Aug', revenue: 6500 },
  { month: 'Sep', revenue: 8000 },
  { month: 'Oct', revenue: 7500 },
  { month: 'Nov', revenue: 9000 },
  { month: 'Dec', revenue: 8500 },
];

export const MOCK_SALES_BY_CATEGORY: SalesByCategoryPoint[] = [
  { category: 'Electronics', sales: 4200 },
  { category: 'Clothing', sales: 3800 },
  { category: 'Home & Garden', sales: 2900 },
  { category: 'Sports', sales: 2100 },
  { category: 'Books', sales: 1800 },
  { category: 'Food', sales: 3200 },
];

export const MOCK_TRAFFIC_SOURCES: TrafficSourcePoint[] = [
  { source: 'Direct', value: 35, fill: '#6366f1' },
  { source: 'Organic Search', value: 28, fill: '#8b5cf6' },
  { source: 'Social Media', value: 22, fill: '#22c55e' },
  { source: 'Referral', value: 15, fill: '#f59e0b' },
];

export const MOCK_USER_GROWTH: UserGrowthPoint[] = [
  { month: 'Jan', users: 1200, activeUsers: 900 },
  { month: 'Feb', users: 1400, activeUsers: 1050 },
  { month: 'Mar', users: 1800, activeUsers: 1350 },
  { month: 'Apr', users: 2100, activeUsers: 1600 },
  { month: 'May', users: 2500, activeUsers: 1900 },
  { month: 'Jun', users: 2800, activeUsers: 2200 },
  { month: 'Jul', users: 3200, activeUsers: 2500 },
  { month: 'Aug', users: 3600, activeUsers: 2800 },
  { month: 'Sep', users: 4100, activeUsers: 3200 },
  { month: 'Oct', users: 4500, activeUsers: 3600 },
  { month: 'Nov', users: 5000, activeUsers: 4000 },
  { month: 'Dec', users: 5500, activeUsers: 4400 },
];

function generateMockUsers(): UserRecord[] {
  const firstNames = [
    'James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda',
    'David', 'Elizabeth', 'William', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
    'Thomas', 'Sarah', 'Christopher', 'Karen', 'Charles', 'Lisa', 'Daniel', 'Nancy',
    'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
    'Steven', 'Emily', 'Paul', 'Donna', 'Andrew', 'Michelle', 'Joshua', 'Carol',
    'Kenneth', 'Amanda', 'Kevin', 'Dorothy', 'Brian', 'Melissa', 'George', 'Deborah',
    'Timothy', 'Stephanie',
  ];
  const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
    'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
    'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
    'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
    'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
    'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
    'Carter', 'Roberts',
  ];
  const roles: UserRecord['role'][] = ['Admin', 'Editor', 'Viewer'];
  const statuses: UserRecord['status'][] = ['Active', 'Inactive'];

  return firstNames.map((firstName, i): UserRecord => {
    const lastName = lastNames[i];
    const role = roles[i % roles.length];
    const status = statuses[i < 40 ? 0 : 1];
    const joinMonth = String((i % 12) + 1).padStart(2, '0');
    const activeMonth = String(Math.min((i % 12) + 2, 12)).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    return {
      id: `usr_${String(i + 1).padStart(3, '0')}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      role,
      status,
      lastActive: `2025-${activeMonth}-${day}`,
      joined: `2024-${joinMonth}-${day}`,
    };
  });
}

export const MOCK_USERS: UserRecord[] = generateMockUsers();
