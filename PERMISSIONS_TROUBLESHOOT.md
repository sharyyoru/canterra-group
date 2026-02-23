# How to Check and Fix Team Member Update Permissions

## Problem
Updates return 200 OK but data is not actually updating. This is typically a **Row-Level Security (RLS)** permission issue in Supabase.

## Quick Diagnosis Steps

### Step 1: Check via Supabase Console
1. Go to: **Supabase Dashboard → Your Project → SQL Editor**
2. Run this query to see current RLS policies:

```sql
SELECT tablename, policyname, qual, with_check
FROM pg_policies
WHERE tablename = 'team_members'
ORDER BY policyname;
```

**Look for the UPDATE policy and check:**
- Does it reference `user_roles` table?
- Does it reference `roles` table?
- Does your user actually have entries in both tables?

### Step 2: Check User Roles
Run this query (replace with actual user ID):

```sql
-- Find your user ID first
SELECT auth.uid();

-- Then check your roles
SELECT ur.user_id, ur.role_id, ur.roles, r.name 
FROM user_roles ur
LEFT JOIN roles r ON ur.role_id = r.id
WHERE ur.user_id = 'YOUR_USER_ID_HERE';
```

**Expected results:**
- Should return 1+ rows
- `role_id` or `roles` column should indicate admin or appropriate role

### Step 3: Test Permissions Manually
Run this test in SQL Editor:

```sql
-- Try a simple update as authenticted user
UPDATE team_members 
SET featured = NOT featured
WHERE id = '5b9279f2-4ef5-4102-b52b-c60ed2dca78c'
RETURNING id, featured, updated_at;
```

## Fix Solutions

### Solution A: Fix the RLS Policy (Recommended)
If the policy is referencing wrong tables, fix it:

```sql
-- Drop old policy
DROP POLICY IF EXISTS "Admins can update team members" ON team_members;

-- Create new policy with correct logic
CREATE POLICY "Authenticated users can update team members" ON team_members
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
```

### Solution B: Create Missing user_roles Entries
If user has no roles:

```sql
-- First find or create admin role
INSERT INTO roles (id, name, description) 
VALUES (gen_random_uuid(), 'admin', 'Administrator')
ON CONFLICT DO NOTHING;

-- Then assign to user
INSERT INTO user_roles (user_id, role_id)
VALUES ('YOUR_USER_ID', (SELECT id FROM roles WHERE name = 'admin'))
ON CONFLICT DO NOTHING;
```

## Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| RLS policy checks `roles` table but uses wrong join | Incorrect foreign key relationship | Recreate policy with `EXISTS` subquery |
| User has no entries in `user_roles` | User not assigned any roles | Add user to user_roles with admin role |
| Policy uses JSON column `roles->>'name'` | Inconsistent schema | Update policy to handle JSON structure |
| Supabase throwing "permission denied" error | RLS fully blocking operation | Verify SELECT works before testing UPDATE |

## Files Created for You

1. **supabase/FIX_TEAM_PERMISSIONS.sql** - Diagnostic and fix SQL scripts
2. **supabase/team_members.sql** - Updated with better RLS policies
3. **src/lib/diagnostics.ts** - TypeScript diagnostic utilities

## Next Steps

1. **Go to Supabase Console** → SQL Editor
2. **Copy-paste the SQL from FIX_TEAM_PERMISSIONS.sql** and run diagnostics
3. **Share the results** and I'll help you fix the specific issue
4. Or **run the FIX section** if you want to use the simpler policy

## Server Logs
When testing, check your Next.js terminal for detailed logs showing:
- What data is being sent
- What Supabase returns
- Exact database state before/after

Look for logs starting with `[API PUT /team/...]` or `[updateTeamMember]`
