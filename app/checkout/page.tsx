"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/lib/cartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { formatCurrency } from "@/lib/utils";
import { getSettingsAction } from "@/lib/actions";
import { isStoreOpen } from "@/lib/businessLogic";
import { generateWhatsAppMessage, getWhatsAppLink } from "@/lib/whatsapp";
import { Settings, Order, PaymentMethod, DeliveryType } from "@/types";
import { ArrowRight, Lock, MapPin, Store } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart();
    const router = useRouter();
    const [settings, setSettings] = useState<Settings | null>(null);
    const [isOpen, setIsOpen] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        deliveryType: "delivery" as DeliveryType,
        address: "",
        neighborhood: "",
        reference: "",
        paymentMethod: "transfer" as PaymentMethod,
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Load Settings
        getSettingsAction().then(s => {
            setSettings(s);
            setIsOpen(isStoreOpen(s));
        });

        // Load saved form data if exists
        const saved = localStorage.getItem("dalMasettoUser");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setFormData(prev => ({ ...prev, ...parsed }));
            } catch (e) { }
        }
    }, []);

    if (items.length === 0) {
        if (typeof window !== "undefined") router.push("/cart");
        return null;
    }

    const deliveryFee = formData.deliveryType === "delivery" ? (settings?.delivery_fee || 0) : 0;
    const total = cartTotal + deliveryFee;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!settings) return;

        if (!isOpen) {
            alert("El local está cerrado en este momento.");
            return;
        }

        if (formData.deliveryType === "delivery") {
            if (!formData.address || !formData.neighborhood) return;
        }

        setLoading(true);

        // Save user data for next time
        localStorage.setItem("dalMasettoUser", JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            address: formData.address,
            neighborhood: formData.neighborhood,
            reference: formData.reference
        }));

        const notes = localStorage.getItem("dalMasettoOrderNotes") || "";

        const order: Order = {
            id: crypto.randomUUID(),
            created_at: new Date().toISOString(),
            customer_name: formData.name,
            customer_phone: formData.phone,
            delivery_type: formData.deliveryType,
            address: formData.address,
            neighborhood: formData.neighborhood,
            reference: formData.reference,
            payment_method: formData.paymentMethod,
            items_json: JSON.stringify(items),
            notes: notes,
            subtotal: cartTotal,
            delivery_fee: deliveryFee,
            total: total,
            status: "new"
        };

        // 1. Generate Message
        const message = generateWhatsAppMessage(order, settings);
        const link = getWhatsAppLink(settings.whatsapp_phone, message);

        // 2. Clear Cart (optional, maybe clear after they come back? lets clear now)
        clearCart();
        localStorage.removeItem("dalMasettoOrderNotes");

        // 3. Open WhatsApp
        window.location.href = link;
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="flex-1 container mx-auto px-4 py-8 max-w-2xl">
                <h1 className="text-2xl font-bold mb-6">Finalizar Pedido</h1>

                {!isOpen && settings && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                        <Lock className="h-5 w-5" />
                        <p className="font-medium">El local se encuentra cerrado.</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Contacto */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-lg font-semibold mb-4">Datos de Contacto</h2>
                        <div className="grid gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre y Apellido</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:ring-primary"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono (WhatsApp)</label>
                                <input
                                    required
                                    type="tel"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:ring-primary"
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Entrega */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-lg font-semibold mb-4">Entrega</h2>
                        <div className="flex gap-4 mb-4">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, deliveryType: "delivery" })}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border transition-all ${formData.deliveryType === "delivery"
                                    ? "border-primary bg-primary/5 text-primary font-bold shadow-sm"
                                    : "border-gray-200 hover:bg-gray-50 text-gray-600"
                                    }`}
                            >
                                <MapPin className="h-5 w-5" />
                                Envío
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, deliveryType: "pickup" })}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border transition-all ${formData.deliveryType === "pickup"
                                    ? "border-primary bg-primary/5 text-primary font-bold shadow-sm"
                                    : "border-gray-200 hover:bg-gray-50 text-gray-600"
                                    }`}
                            >
                                <Store className="h-5 w-5" />
                                Retiro
                            </button>
                        </div>

                        {formData.deliveryType === "delivery" && (
                            <div className="grid gap-4 animate-in fade-in slide-in-from-top-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Dirección (Calle y Altura)</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:ring-primary"
                                        value={formData.address}
                                        onChange={e => setFormData({ ...formData, address: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Barrio / Localidad</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:ring-primary"
                                        value={formData.neighborhood}
                                        onChange={e => setFormData({ ...formData, neighborhood: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Referencia (Opcional)</label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:ring-primary"
                                        value={formData.reference}
                                        onChange={e => setFormData({ ...formData, reference: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        {formData.deliveryType === "pickup" && (
                            <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
                                Retirás por: <strong>Av. Siempre Viva 123</strong>. Te avisaremos cuando tu pedido esté listo.
                            </div>
                        )}
                    </div>

                    {/* Pago */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-lg font-semibold mb-4">Forma de Pago</h2>
                        <div className="space-y-2">
                            {[
                                { id: "transfer", label: "Transferencia Bancaria (Descuento 10% - Aplica en Total)" },
                                { id: "cash", label: "Efectivo al recibir/retirar" },
                                { id: "mercadopago", label: "Mercado Pago" }
                            ].map((method) => (
                                <label key={method.id} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${formData.paymentMethod === method.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-gray-200 hover:bg-gray-50"
                                    }`}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value={method.id}
                                        checked={formData.paymentMethod === method.id}
                                        onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as PaymentMethod })}
                                        className="text-primary focus:ring-primary h-4 w-4"
                                    />
                                    <span className="ml-3 text-sm font-medium text-gray-900">{method.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Total Sticky */}
                    <div className="sticky bottom-0 bg-white border-t border-gray-200 -mx-4 px-4 py-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:static md:shadow-none md:border-0 md:p-0 md:mx-0">
                        <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>{formatCurrency(cartTotal)}</span>
                        </div>
                        {formData.deliveryType === "delivery" && (
                            <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
                                <span>Envío</span>
                                <span>{formatCurrency(deliveryFee)}</span>
                            </div>
                        )}
                        <div className="flex justify-between items-center mb-6 text-xl font-bold text-gray-900">
                            <span>Total</span>
                            <span>{formatCurrency(total)}</span>
                        </div>

                        <button
                            type="submit"
                            disabled={!isOpen || loading}
                            className="w-full bg-whatsapp text-white font-bold py-3.5 px-6 rounded-xl hover:bg-whatsapp/90 transition-all flex items-center justify-center gap-2 bg-[#25D366] text-white"
                        >
                            <span>{isOpen ? "Confirmar Pedido en WhatsApp" : "Local Cerrado"}</span>
                            <ArrowRight className="h-5 w-5" />
                        </button>
                    </div>

                </form>
            </main>
        </div>
    );
}
