import { CartItem } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/lib/cartContext";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

interface CartItemRowProps {
    item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
    const { updateQuantity, removeItem } = useCart();

    return (
        <div className="flex items-center gap-4 py-3 group">
            {/* Image */}
            <div className="relative h-16 w-16 md:h-20 md:w-20 shrink-0 overflow-hidden rounded-sm bg-gray-100 border border-gray-200">
                <Image
                    src={item.image_url}
                    alt={item.name}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Name */}
            <div className="flex-1 min-w-0">
                <h4 className="font-serif text-base md:text-lg text-soft-black leading-tight truncate pr-4">{item.name}</h4>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider md:hidden mt-1">
                    {formatCurrency(item.price)} x {item.quantity}
                </p>
            </div>

            {/* Desktop Layout: Price | Counter | Delete */}
            <div className="hidden md:flex items-center gap-8">
                {/* Price */}
                <p className="font-serif text-lg text-soft-black w-24 text-right">
                    {formatCurrency(item.price * item.quantity)}
                </p>

                {/* Counter */}
                <div className="flex items-center gap-2 border border-gray-200 rounded-sm p-1">
                    <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-6 w-6 flex items-center justify-center text-gray-400 hover:text-[#C62828] hover:bg-red-50 transition-colors disabled:opacity-30"
                        disabled={item.quantity <= 1}
                    >
                        <Minus size={12} />
                    </button>
                    <span className="text-sm font-sans font-medium w-4 text-center text-soft-black">{item.quantity}</span>
                    <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-6 w-6 flex items-center justify-center text-gray-400 hover:text-[#6F8F6A] hover:bg-green-50 transition-colors"
                    >
                        <Plus size={12} />
                    </button>
                </div>

                {/* Delete */}
                <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-300 hover:text-[#C62828] transition-colors p-2"
                >
                    <Trash2 size={18} strokeWidth={1.5} />
                </button>
            </div>

            {/* Mobile Actions (Simpler) */}
            <div className="flex flex-col items-end gap-2 md:hidden">
                <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-300"
                >
                    <Trash2 size={16} />
                </button>
                <div className="flex items-center gap-2 bg-gray-50 rounded-sm p-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                        <Minus size={12} className="text-gray-500" />
                    </button>
                    <span className="text-xs font-medium w-3 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus size={12} className="text-gray-500" />
                    </button>
                </div>
            </div>
        </div>
    );
}
