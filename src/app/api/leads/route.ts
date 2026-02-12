import { NextRequest, NextResponse } from 'next/server';

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  interest?: string;
  message?: string;
  propertyId?: string;
  propertyTitle?: string;
  source: string;
  createdAt: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { firstName, lastName, email, phone, interest, message, propertyId, propertyTitle, source } = body;

    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: 'First name, last name, and email are required' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    const lead: Lead = {
      id: crypto.randomUUID(),
      firstName,
      lastName,
      email,
      phone: phone || undefined,
      interest: interest || undefined,
      message: message || undefined,
      propertyId: propertyId || undefined,
      propertyTitle: propertyTitle || undefined,
      source: source || 'website',
      createdAt: new Date().toISOString(),
    };

    // In production, save to database (MySQL/Supabase)
    // For now, log the lead
    console.log('New lead received:', lead);

    // TODO: Implement database storage
    // Example with Supabase:
    // const { data, error } = await supabase.from('leads').insert(lead);
    
    // Example with MySQL:
    // await db.query('INSERT INTO leads SET ?', lead);

    return NextResponse.json(
      { success: true, message: 'Lead submitted successfully', leadId: lead.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error processing lead:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
