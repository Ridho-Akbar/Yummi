import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/types";

export const getAllProducts = cache(async (): Promise<Product[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("name");

  if (error) throw error;
  return data ?? [];
});