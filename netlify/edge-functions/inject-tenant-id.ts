/**
 * Netlify Edge Function: inject-tenant-id
 * 
 * Purpose: Injects tenant user_id into HTML based on domain lookup
 * 
 * Flow:
 * 1. Extract hostname from incoming request
 * 2. Special case: localhost → hardcode Dana's user_id for development
 * 3. Query Supabase domains table for user_id
 * 4. Inject window.__TENANT_USER_ID__ into HTML <head>
 * 5. If domain not found, inject null (client fallback handles it)
 * 
 * Phase: 2 - Domain Routing Implementation
 * Dependencies: Supabase domains table (Migration 005)
 * Next Phase: Phase 3 TenantProvider will read window.__TENANT_USER_ID__
 */

import type { Context, Config } from "https://deno.land/x/netlify@v0.11.1/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

// Dana's user_id for localhost development
const DANA_USER_ID = "da7a0001-0000-0000-0000-000000000001";

export default async (request: Request, context: Context) => {
  // Get the response first (we'll modify it)
  const response = await context.next();
  
  // Only process HTML responses
  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("text/html")) {
    return response;
  }

  // Extract hostname from request URL
  const url = new URL(request.url);
  const hostname = url.hostname;

  // Development mode: localhost → Dana's user_id (hardcoded)
  if (hostname.includes("localhost") || hostname.includes("127.0.0.1")) {
    console.log(`[Edge Function] Localhost detected → Using Dana's user_id`);
    return injectTenantId(response, DANA_USER_ID);
  }

  // Production mode: Query Supabase domains table
  try {
    // Initialize Supabase client with env vars
    const supabaseUrl = Netlify.env.get("SUPABASE_URL");
    const supabaseAnonKey = Netlify.env.get("SUPABASE_ANON_KEY");

    if (!supabaseUrl || !supabaseAnonKey) {
      console.error("[Edge Function] Missing Supabase environment variables");
      return injectTenantId(response, null);
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Query domains table for user_id
    console.log(`[Edge Function] Looking up domain: ${hostname}`);
    const { data, error } = await supabase
      .from("domains")
      .select("user_id")
      .eq("domain", hostname)
      .single();

    if (error) {
      console.error(`[Edge Function] Supabase query error:`, error);
      return injectTenantId(response, null);
    }

    if (!data || !data.user_id) {
      console.warn(`[Edge Function] Domain not found: ${hostname}`);
      return injectTenantId(response, null);
    }

    console.log(`[Edge Function] Domain found: ${hostname} → ${data.user_id}`);
    return injectTenantId(response, data.user_id);

  } catch (error) {
    console.error(`[Edge Function] Error:`, error);
    return injectTenantId(response, null);
  }
};

/**
 * Injects tenant user_id into HTML before </head> tag
 * @param response - Original HTML response
 * @param userId - User ID to inject (or null if not found)
 * @returns Modified response with injected script
 */
async function injectTenantId(response: Response, userId: string | null): Promise<Response> {
  const html = await response.text();
  
  // Create script tag to inject
  const userIdValue = userId ? `"${userId}"` : "null";
  const scriptTag = `<script>window.__TENANT_USER_ID__ = ${userIdValue};</script>`;
  
  // Inject before </head>
  const modifiedHtml = html.replace("</head>", `${scriptTag}\n</head>`);
  
  // Return modified response
  return new Response(modifiedHtml, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

// Configure edge function to run on all routes
export const config: Config = {
  path: "/*",
};

