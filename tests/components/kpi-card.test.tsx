import { render, screen } from '@testing-library/react';
import { KpiCard } from '@/components/ui/kpi-card';
import { KpiData } from '@/lib/types';

const mockKpi: KpiData = {
  title: 'Total Revenue',
  value: '$45,231',
  change: 12.5,
  changeLabel: 'vs last month',
  icon: 'DollarSign',
};

describe('KpiCard', () => {
  it('renders title and value', () => {
    render(<KpiCard data={mockKpi} />);
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('$45,231')).toBeInTheDocument();
  });

  it('renders positive trend indicator', () => {
    render(<KpiCard data={mockKpi} />);
    expect(screen.getByText('+12.5%')).toBeInTheDocument();
    expect(screen.getByText('vs last month')).toBeInTheDocument();
  });

  it('renders negative trend indicator', () => {
    const negativeKpi: KpiData = { ...mockKpi, change: -2.1 };
    render(<KpiCard data={negativeKpi} />);
    expect(screen.getByText('-2.1%')).toBeInTheDocument();
  });
});
