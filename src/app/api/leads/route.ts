import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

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

    // Save to Supabase
    const leadData = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      phone: phone || null,
      interest: interest || null,
      message: message || null,
      property_id: propertyId || null,
      property_title: propertyTitle || null,
      source: source || 'website',
      status: 'new',
    };

    const { data, error } = await supabase
      .from('leads')
      .insert([leadData]);

    if (error) {
      console.error('Supabase error inserting lead:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      return NextResponse.json(
        { 
          error: 'Failed to submit lead',
          details: error.message || 'Unknown error'
        },
        { status: 500 }
      );
    }

    const leadId = crypto.randomUUID();
    console.log('New lead saved:', leadId, email);

    return NextResponse.json(
      { success: true, message: 'Lead submitted successfully', leadId: leadId },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error processing lead:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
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
