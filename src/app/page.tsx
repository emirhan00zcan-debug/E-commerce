import React from "react";
import { createClient } from '@/lib/supabase/server';
import HomeClient from "@/components/HomeClient";

export default async function Home() {
  const supabase = createClient();

  // Fetch real products from Supabase
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(8);

  if (error) {
    console.error("Error fetching products:", error);
  }

  return <HomeClient initialProducts={products || []} />;
}
