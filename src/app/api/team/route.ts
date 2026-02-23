import { NextRequest, NextResponse } from 'next/server';
import { createTeamMember } from '@/lib/team';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    console.log('Creating team member with data:', body);

    const teamMember = await createTeamMember({
      ...body,
      status: 'active',
    });

    if (!teamMember) {
      console.error('Team member creation returned null');
      return NextResponse.json(
        { 
          error: 'Failed to create team member - check server logs for details',
          success: false
        }, 
        { status: 500 }
      );
    }

    console.log('Team member created successfully:', teamMember.id);
    return NextResponse.json(teamMember, { status: 201 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Error creating team member:', errorMessage);
    console.error('Full error:', error);
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: errorMessage,
        details: error instanceof Error ? error.stack : 'No stack trace available'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
