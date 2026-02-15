"use client";

import { useCart } from "@/lib/cartContext";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
    const { items } = useCart();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm border-b border-gray-100 ${scrolled ? 'py-2 shadow-sm' : 'py-4'}`}>
            <div className="container mx-auto px-4 grid grid-cols-3 items-center">

                {/* Left: Spacer (Balance for centering) */}
                <div className="flex justify-start">
                    {/* Potential Menu Hamburger could go here later */}
                </div>

                {/* Center: Large Logo */}
                <div className="flex justify-center">
                    <Link href="/" className="group flex flex-col items-center">
                        <img
                            src="/logo-dal-masetto.png"
                            alt="DAL MASETTO Logo"
                            className={`${scrolled ? 'h-16' : 'h-24'} w-auto object-contain transition-all duration-300 drop-shadow-sm`}
                        />
                    </Link>
                </div>

                {/* Right: Actions (Cart) */}
                <div className="flex justify-end items-center gap-4">
                    <Link href="/cart" className="relative p-2 text-[#1A1A1A] hover:text-[#C62828] transition-colors flex items-center justify-center">
                        <ShoppingBag size={24} strokeWidth={1.5} />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-[#C62828] text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full shadow-sm">
                                {itemCount}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
}
