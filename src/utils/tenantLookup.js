/**
 * Tenant Lookup Utility
 * 
 * Purpose: Client-side fallback for domain → user_id lookup
 * 
 * Primary Source: window.__TENANT_USER_ID__ (injected by edge function)
 * Fallback: Direct Supabase query if edge function fails
 * 
 * Phase: 2 - Domain Routing Implementation
 * Usage: Phase 3 TenantProvider will use this to get user_id
 */

import { supabase } from '../lib/supabaseClient'

// Dana's user_id for localhost development
const DANA_USER_ID = 'da7a0001-0000-0000-0000-000000000001'

/**
 * Get tenant user_id based on current domain
 * 
 * Strategy:
 * 1. Try window.__TENANT_USER_ID__ first (from edge function)
 * 2. Fallback: Query domains table client-side
 * 3. Special case: localhost → return Dana's user_id
 * 
 * @returns {Promise<string|null>} User ID or null if not found
 */
export async function getTenantUserId() {
  // Step 1: Check if edge function already injected user_id
  if (typeof window !== 'undefined' && window.__TENANT_USER_ID__ !== undefined) {
    console.log('[Tenant Lookup] Using edge function user_id:', window.__TENANT_USER_ID__)
    return window.__TENANT_USER_ID__
  }

  // Step 2: Fallback - query database client-side
  const hostname = window.location.hostname

  // Special case: localhost → Dana's user_id
  if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
    console.log('[Tenant Lookup] Localhost detected → Using Dana\'s user_id')
    return DANA_USER_ID
  }

  // Query Supabase domains table
  try {
    console.log('[Tenant Lookup] Querying domains table for:', hostname)
    
    const { data, error } = await supabase
      .from('domains')
      .select('user_id')
      .eq('domain', hostname)
      .single()

    if (error) {
      console.error('[Tenant Lookup] Supabase error:', error)
      return null
    }

    if (!data || !data.user_id) {
      console.warn('[Tenant Lookup] Domain not found:', hostname)
      return null
    }

    console.log('[Tenant Lookup] Domain found:', hostname, '→', data.user_id)
    return data.user_id

  } catch (error) {
    console.error('[Tenant Lookup] Error:', error)
    return null
  }
}

/**
 * Check if current domain is configured in database
 * Useful for showing "domain not configured" error messages
 * 
 * @returns {Promise<boolean>} True if domain exists, false otherwise
 */
export async function isDomainConfigured() {
  const userId = await getTenantUserId()
  return userId !== null
}

