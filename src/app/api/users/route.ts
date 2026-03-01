import { NextRequest, NextResponse } from 'next/server';
import { MOCK_USERS } from '@/lib/mock-data';
import { UsersResponse } from '@/lib/types';

export async function GET(request: NextRequest): Promise<NextResponse<UsersResponse>> {
  const { searchParams } = request.nextUrl;
  const page = Math.max(1, Number(searchParams.get('page') ?? '1'));
  const pageSize = Math.max(1, Number(searchParams.get('pageSize') ?? '10'));

  const total = MOCK_USERS.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const users = MOCK_USERS.slice(start, start + pageSize);

  const data: UsersResponse = {
    users,
    total,
    page,
    pageSize,
    totalPages,
  };

  return NextResponse.json(data);
}
