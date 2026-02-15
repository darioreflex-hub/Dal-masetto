"use client";

import { useCart } from "@/lib/cartContext";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";

export default function CartPage() {
    const { items, removeItem, updateQuantity, clearCart } = useCart();
    const [notes, setNotes] = useState("");

    const updateNotes = (text: string) => {
        setNotes(text);
        localStorage.setItem("orderNotes", text);
    };

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + 1500; // Hardcoded delivery fee for now

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                    <ShoppingBag size={48} />
                </div>
                <h1 className="text-3xl font-serif text-soft-black mb-4">Tu carrito está vacío</h1>
                <p className="text-gray-500 mb-8 font-sans">¡Descubrí nuestros sabores italianos!</p>
                <Link
                    href="/"
                    className="inline-block bg-[#C62828] text-white px-8 py-3 rounded-sm uppercase tracking-widest text-sm font-bold hover:bg-red-800 transition-colors"
                >
                    Ver Menú
                </Link>
            </div>
        );
    }

    return (
        <div className="container max-w-6xl mx-auto px-4 py-8 md:py-12">
            <h1 className="text-3xl md:text-4xl font-serif text-soft-black mb-8 md:mb-10 text-center md:text-left">Tu Pedido</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* Products Section (Left - Wider) */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white rounded-none border-t border-b border-gray-100 divide-y divide-gray-50">
                        {items.map(item => (
                            <CartItemRow key={item.id} item={item} />
                        ))}
                    </div>

                    <div className="pt-4">
                        <label className="block text-xs font-serif text-gray-500 font-bold tracking-widest uppercase mb-2">Notas de cocina</label>
                        <textarea
                            value={notes}
                            onChange={(e) => updateNotes(e.target.value)}
                            placeholder="Aclaraciones para el chef..."
                            className="w-full rounded-sm border border-gray-200 p-3 text-sm focus:border-[#6F8F6A] focus:ring-1 focus:ring-[#6F8F6A] outline-none transition-all placeholder:text-gray-300 font-sans bg-gray-50/50 resize-none"
                            rows={2}
                        />
                    </div>
                </div>

                {/* Summary Section (Right - Narrower) */}
                <div className="lg:col-span-4 pl-0 lg:pl-4">
                    <div className="bg-gray-50/50 p-6 md:p-8 border border-gray-100 sticky top-28">
                        <h2 className="font-serif text-lg text-soft-black mb-6 text-center tracking-wide">Resumen</h2>

                        <div className="space-y-3 mb-6 font-sans text-sm text-gray-600">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500">Subtotal</span>
                                <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500">Envío</span>
                                <span className="font-medium text-gray-900">{formatCurrency(1500)}</span>
                            </div>

                            <div className="my-4 border-t border-gray-200"></div>

                            <div className="flex justify-between items-end">
                                <span className="text-base font-serif text-soft-black">Total</span>
                                <span className="text-3xl font-serif font-bold text-[#C62828] leading-none">{formatCurrency(total)}</span>
                            </div>
                        </div>

                        <Link
                            href="/checkout"
                            className="block w-full bg-[#C62828] text-white text-center py-3 rounded-sm uppercase tracking-[0.2em] text-xs font-bold hover:bg-black transition-colors shadow-sm"
                        >
                            Continuar
                        </Link>

                        <div className="mt-4 text-center">
                            <Link href="/" className="text-[10px] text-gray-400 hover:text-[#6F8F6A] uppercase tracking-widest border-b border-transparent hover:border-[#6F8F6A] transition-all">
                                Seguir comprando
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
