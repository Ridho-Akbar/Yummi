import "server-only";
import { createClient as CreateSupabaseClient } from "@supabase/supabase-js";
import { createMockSupabaseClient } from "./mock";

function createRealAdminClient(url: string, key: string) {
  return CreateSupabaseClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export function createAdminClient(): ReturnType<typeof createRealAdminClient> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return createMockSupabaseClient() as unknown as ReturnType<
      typeof createRealAdminClient
    >;
  }

  return createRealAdminClient(url, key);
}