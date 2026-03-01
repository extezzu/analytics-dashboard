import { render, screen, fireEvent } from '@testing-library/react';
import { DataTable } from '@/components/ui/data-table';
import { UserRecord } from '@/lib/types';

const mockUsers: UserRecord[] = [
  {
    id: 'usr_001',
    name: 'Alice Smith',
    email: 'alice@example.com',
    role: 'Admin',
    status: 'Active',
    lastActive: '2025-03-01',
    joined: '2024-01-15',
  },
  {
    id: 'usr_002',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'Editor',
    status: 'Active',
    lastActive: '2025-02-28',
    joined: '2024-02-20',
  },
  {
    id: 'usr_003',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    role: 'Viewer',
    status: 'Inactive',
    lastActive: '2025-01-10',
    joined: '2024-03-05',
  },
];

describe('DataTable', () => {
  it('renders table with user data', () => {
    render(<DataTable data={mockUsers} />);
    expect(screen.getByText('Alice Smith')).toBeInTheDocument();
    expect(screen.getByText('bob@example.com')).toBeInTheDocument();
    expect(screen.getByText('Viewer')).toBeInTheDocument();
  });

  it('filters users by search', () => {
    render(<DataTable data={mockUsers} />);
    const searchInput = screen.getByPlaceholderText('Search users...');
    fireEvent.change(searchInput, { target: { value: 'alice' } });
    expect(screen.getByText('Alice Smith')).toBeInTheDocument();
    expect(screen.queryByText('Bob Johnson')).not.toBeInTheDocument();
  });

  it('shows no results message', () => {
    render(<DataTable data={mockUsers} />);
    const searchInput = screen.getByPlaceholderText('Search users...');
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } });
    expect(screen.getByText('No users found')).toBeInTheDocument();
  });

  it('sorts by column when clicked', () => {
    render(<DataTable data={mockUsers} />);
    const nameHeader = screen.getByRole('button', { name: /sort by name/i });
    fireEvent.click(nameHeader);
    const rows = screen.getAllByRole('row');
    // Header row + data rows, first data row should be Alice (asc)
    expect(rows[1]).toHaveTextContent('Alice Smith');
  });

  it('renders column headers', () => {
    render(<DataTable data={mockUsers} />);
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Role')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });
});
