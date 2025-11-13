import { NextRequest, NextResponse } from 'next/server';
import { generateContentPackage } from '../../../lib/generator';
import { BrandProfileSchema, PublishingRequestSchema } from '../../../lib/schema';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const brand = BrandProfileSchema.parse(body.brand);
    const request = PublishingRequestSchema.parse(body.request);

    const pkg = generateContentPackage(brand, request);
    return new NextResponse(JSON.stringify(pkg), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  } catch (err: any) {
    const message = err?.message || 'Invalid request';
    return new NextResponse(message, { status: 400 });
  }
}
