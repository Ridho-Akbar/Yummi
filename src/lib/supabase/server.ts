import { createServerClient } from "@supabase/ssr";
import { cookies, headers } from "next/headers";
import { createMockSupabaseClient } from "./mock";

function createRealServerClient(
  url: string,
  key: string,
  cookieStore: Awaited<ReturnType<typeof cookies>>,
  isHttps: boolean
) {
  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, {
              ...options,
              ...(isHttps
                ? { sameSite: "none" as const, secure: true, partitioned: true }
                : {}),
            })
          );
        } catch {
          // Dipanggil dari Server Component; cookie tidak bisa di-set.
          // Proxy akan menangani refresh session.
        }
      },
    },
  });
}

export async function createClient(): Promise<
  ReturnType<typeof createRealServerClient>
> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return createMockSupabaseClient() as unknown as ReturnType<
      typeof createRealServerClient
    >;
  }

  const [cookieStore, headersList] = await Promise.all([cookies(), headers()]);
  const isHttps = headersList.get("x-forwarded-proto") === "https";
  return createRealServerClient(url, key, cookieStore, isHttps);
}