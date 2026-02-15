"use client";

import { Product } from "@/types";
import { useCart } from "@/lib/cartContext";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import { Plus } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();
    const [isAdded, setIsAdded] = useState(false);
    const outOfStock = product.stock <= 0;

    const handleAdd = () => {
        if (outOfStock) return;
        addItem(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="group bg-white rounded-none md:rounded-lg overflow-hidden border border-gray-100/80 hover:border-gray-300 transition-all duration-500 hover:shadow-lg">
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-50">
                {product.image_url ? (
                    <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className={`object-cover transition-transform duration-700 group-hover:scale-105 ${outOfStock ? 'grayscale opacity-60' : ''}`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-300">
                        <span className="font-serif italic text-2xl opacity-30">Dal Masetto</span>
                    </div>
                )}

                {/* Tags */}
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {product.tags?.map(tag => (
                        <span key={tag} className="bg-[#6F8F6A]/95 text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold shadow-sm">
                            {tag}
                        </span>
                    ))}
                </div>

                {outOfStock && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
                        <span className="bg-[#C62828] text-white px-4 py-2 font-serif italic text-lg shadow-sm border border-white">
                            Agotado
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col gap-3">
                <div className="flex justify-between items-start gap-4">
                    <h3 className="font-serif text-xl leading-snug text-soft-black group-hover:text-[#C62828] transition-colors duration-300">
                        {product.name}
                    </h3>
                </div>

                <p className="text-sm text-gray-500 font-sans leading-relaxed line-clamp-2 min-h-[2.5em] font-light">
                    {product.description}
                </p>

                <div className="mt-2 flex items-end justify-between border-t border-gray-50 pt-4">
                    <span className="font-serif text-xl font-medium text-[#C62828]">
                        {formatCurrency(product.price)}
                    </span>

                    <button
                        onClick={handleAdd}
                        disabled={outOfStock}
                        className={`py-2 px-4 rounded-sm flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase transition-all
                ${outOfStock
                                ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                : isAdded
                                    ? 'bg-[#6F8F6A] text-white'
                                    : 'bg-transparent text-soft-black border border-gray-200 hover:bg-[#C62828] hover:text-white hover:border-[#C62828]'
                            }`}
                    >
                        {outOfStock ? (
                            "No Disp."
                        ) : isAdded ? (
                            "Agregado"
                        ) : (
                            <>
                                Agregar
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
