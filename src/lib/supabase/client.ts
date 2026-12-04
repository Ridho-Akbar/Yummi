import { createBrowserClient } from "@supabase/ssr";
import { createMockSupabaseClient } from "./mock";

function createRealBrowserClient(url: string, key: string) {
  return createBrowserClient(url, key);
}

export function createClient(): ReturnType<typeof createRealBrowserClient> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return createMockSupabaseClient() as unknown as ReturnType<
      typeof createRealBrowserClient
    >;
  }

  return createRealBrowserClient(url, key);
}