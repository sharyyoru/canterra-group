import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { updateTeamMember, deleteTeamMember } from '@/lib/team';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();

    console.log(`\n[API PUT /team/${id}] ===== START REQUEST =====`);
    console.log(`[API PUT /team/${id}] Received body:`, JSON.stringify(body, null, 2));
    console.log(`[API PUT /team/${id}] Body keys:`, Object.keys(body));

    // Get auth token from request headers (passed from client)
    const authHeader = request.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    
    console.log(`[API PUT /team/${id}] Auth token present:`, !!token);

    // Create authenticated Supabase client using the token from request
    let supabaseClient;
    
    if (token) {
      console.log(`[API PUT /team/${id}] Using authenticated client with token`);
      supabaseClient = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          global: {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        }
      );
    } else {
      console.warn(`[API PUT /team/${id}] No auth token - using default client (connections may fail)`);
      const { supabase } = await import('@/lib/supabaseClient');
      supabaseClient = supabase;
    }

    // Update directly using authenticated client
    console.log(`[API PUT /team/${id}] Executing update query...`);
    const { data: updateData, error: directError, count } = await supabaseClient
      .from('team_members')
      .update(body)
      .eq('id', id)
      .select();

    console.log(`[API PUT /team/${id}] Direct update response:`, {
      error: directError?.message,
      rowsAffected: count,
      dataReturned: updateData?.length,
    });

    if (directError) {
      console.error(`[API PUT /team/${id}] Direct update failed:`, {
        message: directError.message,
        code: (directError as any).code,
        hint: (directError as any).hint,
      });
      
      // If direct update failed, try the function approach
      console.log(`[API PUT /team/${id}] Falling back to updateTeamMember function...`);
    }

    const teamMember = updateData?.[0] || await updateTeamMember(id, body);

    console.log(`[API PUT /team/${id}] Final result:`, teamMember ? 'success' : 'failed');
    
    if (teamMember) {
      console.log(`[API PUT /team/${id}] Updated fields sample:`, {
        id: teamMember.id,
        name: teamMember.name,
        updated_at: teamMember.updated_at,
      });
    }

    if (!teamMember) {
      console.error(`[API PUT /team/${id}] UPDATE FAILED - returning 404`);
      console.log(`[API PUT /team/${id}] ===== END REQUEST (FAILED) =====\n`);
      return NextResponse.json({ error: 'Team member not found or update failed' }, { status: 404 });
    }

    console.log(`[API PUT /team/${id}] SUCCESS - returning 200`);
    console.log(`[API PUT /team/${id}] ===== END REQUEST (SUCCESS) =====\n`);
    return NextResponse.json(teamMember, { status: 200 });
  } catch (error) {
    console.error('[API PUT /team] Exception:', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: errorMessage,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const success = await deleteTeamMember(id);

    if (!success) {
      return NextResponse.json({ error: 'Failed to delete team member' }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error deleting team member:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
