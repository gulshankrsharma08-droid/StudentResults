import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const url = new URL(request.url);
  const response = NextResponse.redirect(new URL('/lecturer', url.origin));
  response.cookies.delete('lecturer_token');
  return response;
}
