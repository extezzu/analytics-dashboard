'use client';

import { useState, useMemo, ReactElement } from 'react';

import { Search, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

import { UserRecord, SortConfig, SortDirection } from '@/lib/types';
import { cn, formatDate } from '@/lib/utils';
import { Pagination } from './pagination';
import { DEFAULT_PAGE_SIZE } from '@/lib/constants';

interface DataTableProps {
  data: UserRecord[];
}

interface Column {
  key: keyof UserRecord;
  label: string;
  sortable: boolean;
}

const COLUMNS: Column[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'lastActive', label: 'Last Active', sortable: true },
  { key: 'joined', label: 'Joined', sortable: true },
];

const ROLE_STYLES: Record<UserRecord['role'], string> = {
  Admin: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  Editor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Viewer: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
};

function getSortIcon(column: string, sortConfig: SortConfig | null): ReactElement {
  if (!sortConfig || sortConfig.key !== column) {
    return <ArrowUpDown size={14} className="text-gray-400" />;
  }
  return sortConfig.direction === 'asc'
    ? <ArrowUp size={14} className="text-indigo-500" />
    : <ArrowDown size={14} className="text-indigo-500" />;
}

function useTableData(data: UserRecord[]) {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    const query = search.toLowerCase();
    if (!query) return data;
    return data.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query)
    );
  }, [data, search]);

  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key as keyof UserRecord];
      const bVal = b[sortConfig.key as keyof UserRecord];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  const totalPages = Math.ceil(sortedData.length / DEFAULT_PAGE_SIZE);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * DEFAULT_PAGE_SIZE,
    currentPage * DEFAULT_PAGE_SIZE
  );

  const handleSort = (key: string) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        const next: SortDirection = prev.direction === 'asc' ? 'desc' : 'asc';
        return { key, direction: next };
      }
      return { key, direction: 'asc' };
    });
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return { search, sortConfig, currentPage, setCurrentPage, sortedData, paginatedData, totalPages, handleSort, handleSearch };
}

export function DataTable({ data }: DataTableProps) {
  const table = useTableData(data);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <SearchBar value={table.search} onChange={table.handleSearch} />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <TableHeader sortConfig={table.sortConfig} onSort={table.handleSort} />
          <TableBody data={table.paginatedData} />
        </table>
      </div>
      <TableFooter
        currentPage={table.currentPage}
        totalPages={table.totalPages}
        totalItems={table.sortedData.length}
        onPageChange={table.setCurrentPage}
      />
    </div>
  );
}

function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="p-4 border-b border-gray-200 dark:border-gray-800">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search users..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
          aria-label="Search users"
        />
      </div>
    </div>
  );
}

function TableHeader({ sortConfig, onSort }: { sortConfig: SortConfig | null; onSort: (key: string) => void }) {
  return (
    <thead>
      <tr className="border-b border-gray-200 dark:border-gray-800">
        {COLUMNS.map((col) => (
          <th key={col.key} className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400">
            {col.sortable ? (
              <button
                onClick={() => onSort(col.key)}
                className="flex items-center gap-1 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                aria-label={`Sort by ${col.label}`}
              >
                {col.label}
                {getSortIcon(col.key, sortConfig)}
              </button>
            ) : (
              col.label
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function TableBody({ data }: { data: UserRecord[] }) {
  if (data.length === 0) {
    return (
      <tbody>
        <tr>
          <td colSpan={COLUMNS.length} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
            No users found
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {data.map((user) => (
        <tr key={user.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{user.name}</td>
          <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{user.email}</td>
          <td className="px-4 py-3">
            <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', ROLE_STYLES[user.role])}>
              {user.role}
            </span>
          </td>
          <td className="px-4 py-3">
            <span className={cn('inline-flex items-center gap-1 text-xs font-medium', user.status === 'Active' ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-500')}>
              <span className={cn('w-1.5 h-1.5 rounded-full', user.status === 'Active' ? 'bg-green-500' : 'bg-gray-400')} />
              {user.status}
            </span>
          </td>
          <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{formatDate(user.lastActive)}</td>
          <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{formatDate(user.joined)}</td>
        </tr>
      ))}
    </tbody>
  );
}

interface TableFooterProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

function TableFooter({ currentPage, totalPages, totalItems, onPageChange }: TableFooterProps) {
  const start = ((currentPage - 1) * DEFAULT_PAGE_SIZE) + 1;
  const end = Math.min(currentPage * DEFAULT_PAGE_SIZE, totalItems);

  return (
    <div className="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-800">
      <span className="text-sm text-gray-500 dark:text-gray-400">
        Showing {start}–{end} of {totalItems}
      </span>
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  );
}
