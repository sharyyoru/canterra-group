import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  try {
    console.log('\n=== PERMISSION DIAGNOSTIC ===');

    // Get auth token from cookies
    const authToken = request.cookies.get('sb-auth-token')?.value || 
                     request.headers.get('Authorization')?.replace('Bearer ', '');

    if (!authToken) {
      console.log('[DIAGNOSTIC] No auth token found in cookies or headers');
      return NextResponse.json({
        authenticated: false,
        error: 'Not authenticated - no auth token found',
        hint: 'Make sure you are logged in before running diagnostics',
      }, { status: 401 });
    }

    // Create authenticated Supabase client with the token
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        global: {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      }
    );

    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      console.log('[DIAGNOSTIC] User not authenticated:', authError?.message);
      return NextResponse.json({
        authenticated: false,
        error: authError?.message || 'Failed to get user',
        hint: 'Token may be invalid or expired. Try logging in again.',
      }, { status: 401 });
    }

    console.log('[DIAGNOSTIC] User:', user.id);

    // Check user_roles
    const { data: userRoles, error: rolesError } = await supabase
      .from('user_roles')
      .select('*')
      .eq('user_id', user.id);

    console.log('[DIAGNOSTIC] User roles query error:', rolesError?.message || 'none');
    console.log('[DIAGNOSTIC] User roles found:', userRoles?.length || 0);

    if (userRoles && userRoles.length > 0) {
      console.log('[DIAGNOSTIC] Roles:', userRoles);
    }

    // Try to fetch a team member (should work)
    const { data: selectData, error: selectError, count: selectCount } = await supabase
      .from('team_members')
      .select('id, name, title', { count: 'exact' })
      .limit(1);

    console.log('[DIAGNOSTIC] SELECT test - Error:', selectError?.message || 'none', 'Count:', selectCount);

    // Try to UPDATE with just the ID (permission check)
    const testId = '5b9279f2-4ef5-4102-b52b-c60ed2dca78c';
    const { error: updateError, count: updateCount } = await supabase
      .from('team_members')
      .update({ display_order: 0 })
      .eq('id', testId);

    console.log('[DIAGNOSTIC] UPDATE test - Error:', updateError?.message || 'none', 'Rows affected:', updateCount);

    if (updateError) {
      console.log('[DIAGNOSTIC] UPDATE error code:', (updateError as any).code);
      console.log('[DIAGNOSTIC] UPDATE error hint:', (updateError as any).hint);
      console.log('[DIAGNOSTIC] UPDATE error details:', (updateError as any).details);
    }

    console.log('=== END DIAGNOSTIC ===\n');

    return NextResponse.json({
      authenticated: true,
      userId: user.id,
      email: user.email,
      userRoles: {
        count: userRoles?.length || 0,
        data: userRoles,
        error: rolesError?.message,
      },
      permissions: {
        canSelect: !selectError,
        selectError: selectError?.message,
        selectErrorCode: (selectError as any)?.code,
        
        canUpdate: !updateError,
        updateError: updateError?.message,
        updateErrorCode: (updateError as any)?.code,
        updateErrorHint: (updateError as any)?.hint,
        updateErrorDetails: (updateError as any)?.details,
        rowsAffectedByUpdate: updateCount,
      },
      diagnosis: {
        issue: !userRoles || userRoles.length === 0 ? 'NO_ROLES' : 
               updateError ? 'UPDATE_FAILED' : 
               updateCount === 0 ? 'NO_ROWS_AFFECTED' : 'OK',
        message: !userRoles || userRoles.length === 0 ? 'User has no roles assigned' :
                 updateError ? `Update blocked by RLS: ${updateError.message}` :
                 updateCount === 0 ? 'Update allowed but no rows matched' :
                 'Everything looks good!',
      }
    });

  } catch (err) {
    console.error('[DIAGNOSTIC] Exception:', err);
    return NextResponse.json({
      error: 'Diagnostic failed',
      message: err instanceof Error ? err.message : String(err),
    }, { status: 500 });
  }
}
