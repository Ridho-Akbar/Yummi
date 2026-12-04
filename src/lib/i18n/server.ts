import "server-only";
import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE_NAME, type Locale } from "./types";

export async function getLocale(): Promise<Locale> {
  try {
    const store = await cookies();
    const val = store.get(LOCALE_COOKIE_NAME)?.value;
    if (val === "id" || val === "en") return val;
    return DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}
