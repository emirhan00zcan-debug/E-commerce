"use server";

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function updateOrderStatus(formData: FormData) {
    const orderId = formData.get("orderId") as string;
    const newStatus = formData.get("status") as string;

    if (!orderId || !newStatus) return;

    const supabase = createClient();
    const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

    if (error) {
        console.error("Failed to update order status via Supabase:", error);
        return;
    }

    revalidatePath("/dashboard/admin/orders");
}

import { ShippingInfo, OrderItem } from '@/types';

// Keep signature for compatibility if used elsewhere, but route through Supabase
export async function createOrder(
    customerId: string,
    items: OrderItem[],
    totalAmount: number,
    shipping: ShippingInfo
) {
    try {
        const supabase = createClient();

        const { data: order, error } = await supabase.from('orders').insert({
            user_id: customerId,
            total_amount: totalAmount,
            shipping_name: shipping.fullName,
            shipping_phone: shipping.phone,
            shipping_email: shipping.email,
            shipping_city: shipping.city,
            shipping_address: shipping.address,
            status: 'PAID',
        }).select().single();

        if (error || !order) throw new Error(error?.message || "Insert failed");

        // Insert order items
        const preparedItems = items.map(item => ({
            order_id: order.id,
            product_id: item.productId,
            quantity: item.quantity,
            price: item.price
        }));

        const { error: itemsError } = await supabase.from('order_items').insert(preparedItems);

        if (itemsError) {
            console.error("Failed to insert order items:", itemsError);
            // We don't necessarily want to fail the whole process if items fail but order succeeded, 
            // but for data integrity it's better to log it.
        }

        revalidatePath('/dashboard/customer');
        revalidatePath('/dashboard/vendor');

        return { success: true, orderId: order.id };
    } catch (error) {
        console.error("Failed to create order via Supabase:", error);
        return { success: false, error: "Sipariş oluşturulamadı." };
    }
}
