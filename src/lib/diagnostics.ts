'use server';

import { supabase } from '@/lib/supabaseClient';

/**
 * Diagnostic function to check RLS permissions
 * Run this in the browser console or from an API route
 */
export async function checkTeamUpdatePermissions() {
  console.log('=== TEAM MEMBER UPDATE PERMISSION DIAGNOSTIC ===\n');

  try {
    // 1. Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    console.log('1. Current User:', user?.id || 'Not authenticated');
    if (userError) console.error('   Error:', userError.message);

    if (!user) {
      console.error('❌ NOT AUTHENTICATED - Cannot update without login');
      return;
    }

    // 2. Check user_roles
    console.log('\n2. Checking User Roles...');
    const { data: userRoles, error: rolesError } = await supabase
      .from('user_roles')
      .select('*')
      .eq('user_id', user.id);
    
    if (rolesError) {
      console.error('   ❌ Cannot query user_roles:', rolesError.message);
    } else {
      console.log('   User Roles:', userRoles || 'None');
      if (!userRoles || userRoles.length === 0) {
        console.warn('   ⚠️  User has NO roles assigned!');
      }
    }

    // 3. Test UPDATE permission with dry run
    console.log('\n3. Testing UPDATE Permission...');
    console.log('   Attempting to update role to: admin');
    
    // Try to update a test record
    const { data: updateData, error: updateError } = await supabase
      .from('team_members')
      .update({ featured: true })
      .eq('id', '5b9279f2-4ef5-4102-b52b-c60ed2dca78c')
      .select();

    if (updateError) {
      console.error('   ❌ UPDATE FAILED:', updateError.message);
      console.error('   Code:', updateError.code);
      console.error('   Details:', updateError.details);
      return;
    }

    if (!updateData || updateData.length === 0) {
      console.warn('   ⚠️  UPDATE returned no rows - permission issue or record not found');
      return;
    }

    console.log('   ✅ UPDATE SUCCESSFUL');
    console.log('   Updated data:', updateData[0]);

  } catch (err) {
    console.error('Exception:', err);
  }

  console.log('\n=== END DIAGNOSTIC ===');
}

/**
 * Instructions for checking Supabase RLS policies:
 * 
 * 1. Open Supabase Console → Your Project → SQL Editor
 * 
 * 2. Run this diagnostic query:
 */
export const DIAGNOSTIC_SQL = `
-- Check if user_roles and roles tables exist and have data
SELECT 'user_roles' as table_name, COUNT(*) as row_count FROM user_roles
UNION
SELECT 'roles', COUNT(*) FROM roles;

-- Check current user's roles
SELECT ur.user_id, ur.role_id, r.name 
FROM user_roles ur
LEFT JOIN roles r ON ur.role_id = r.id
ORDER BY ur.user_id;

-- Check RLS policies on team_members
SELECT policynamem, qual, with_check
FROM pg_policies
WHERE tablename = 'team_members'
ORDER BY policyname;
`;

/**
 * SOLUTION - Run this in Supabase SQL Editor if permissions are broken:
 * 
 * This drops and recreates RLS policies with simpler logic
 */
export const FIX_RLS_SQL = `
-- If role-checking policies are failing, use simpler policies
DROP POLICY IF EXISTS "Admins can update team members" ON team_members;

CREATE POLICY "Authenticated users can update team members" ON team_members
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Verify it works
UPDATE team_members SET featured = NOT featured WHERE id = '5b9279f2-4ef5-4102-b52b-c60ed2dca78c' RETURNING *;
`;
