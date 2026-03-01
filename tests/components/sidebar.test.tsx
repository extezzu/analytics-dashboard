import { render, screen } from '@testing-library/react';
import { Sidebar } from '@/components/layout/sidebar';

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Sidebar', () => {
  const defaultProps = {
    isOpen: true,
    isCollapsed: false,
    onClose: jest.fn(),
    onToggleCollapse: jest.fn(),
  };

  it('renders brand text and nav links', () => {
    render(<Sidebar {...defaultProps} />);
    const analyticsTexts = screen.getAllByText('Analytics');
    expect(analyticsTexts).toHaveLength(2); // brand + nav link
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('hides text when collapsed', () => {
    render(<Sidebar {...defaultProps} isCollapsed={true} />);
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    expect(screen.queryByText('Users')).not.toBeInTheDocument();
  });

  it('marks active link', () => {
    render(<Sidebar {...defaultProps} />);
    const dashboardLink = screen.getByRole('link', { name: /dashboard/i });
    expect(dashboardLink).toHaveAttribute('aria-current', 'page');
  });
});
