"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
    let success = false;
    const supabase = createClient();

    try {
        const name = formData.get("name") as string;
        const price = parseFloat(formData.get("price") as string);
        const description = formData.get("description") as string;
        const imageUrl = formData.get("imageUrl") as string;
        const lumen = parseInt(formData.get("lumens") as string);
        const difficulty = formData.get("difficulty") as string;
        const vendorId = formData.get("vendorId") as string;

        // Validation Layer
        if (!name || isNaN(price) || isNaN(lumen) || !difficulty || !imageUrl || !vendorId) {
            return {
                success: false,
                error: "Lütfen tüm zorunlu alanları doldurun (Ad, Fiyat, Lümen, Zorluk, Görsel)."
            };
        }

        const slug = name.toLowerCase().trim().replace(/ /g, "-").replace(/[^\w-]+/g, "") + "-" + Math.random().toString(36).substring(7);

        const { error } = await supabase.from('products').insert({
            name,
            slug,
            price,
            description,
            image_url: imageUrl,
            lumens: lumen,
            wattage: 0, // Fallback
            difficulty,
            vendor_id: vendorId,
            stock: 10,
            category: "Lighting",
            manufacturer: 'HomeSync'
        });

        if (error) throw error;

        revalidatePath("/katalog");
        success = true;
    } catch (error) {
        console.error("Autonomous shell creation failed via Supabase:", error);
        return { success: false, error: "Ürün oluşturulurken bir sistemsel hata oluştu." };
    }

    if (success) {
        redirect("/katalog");
    }
}
