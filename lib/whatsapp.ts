import { Order, Settings, CartItem } from "@/types";
import { formatCurrency } from "./utils";

export function generateWhatsAppMessage(order: Order, settings: Settings): string {
    const itemsList = JSON.parse(order.items_json) as CartItem[];

    const itemsText = itemsList
        .map(
            (item) =>
                `- ${item.quantity}x ${item.name} — ${formatCurrency(item.price)} c/u = ${formatCurrency(
                    item.price * item.quantity
                )}`
        )
        .join("\n");

    const addressLine = order.delivery_type === "delivery"
        ? `Dirección: ${order.address}\nBarrio/Localidad: ${order.neighborhood}\nReferencia: ${order.reference || "-"}`
        : "Retiro por el local";

    const message = `${settings.message_template}
------------------------------------------------
DAL MASETTO — NUEVO PEDIDO
Cliente: ${order.customer_name}
Tel: ${order.customer_phone}
Tipo: ${order.delivery_type === "delivery" ? "Envío a domicilio" : "Retiro en local"}
${addressLine}
Pago: ${order.payment_method === "mercadopago" ? "Mercado Pago" : order.payment_method === "transfer" ? "Transferencia" : "Efectivo"}

Items:
${itemsText}

Notas: ${order.notes || "-"}
------------------------------------------------
Subtotal: ${formatCurrency(order.subtotal)}
Envío: ${formatCurrency(order.delivery_fee)}
TOTAL: ${formatCurrency(order.total)}
Fecha/Hora: ${new Date().toLocaleString("es-AR")}
------------------------------------------------`;

    return encodeURIComponent(message);
}

export function getWhatsAppLink(phone: string, message: string): string {
    // Remove non-numeric characters from phone
    const cleanPhone = phone.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${message}`;
}
