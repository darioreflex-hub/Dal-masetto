"use client";

import { Category } from "@/types";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface CategoryTabsProps {
    categories: Category[];
    activeCategory: string;
    onSelect: (id: string) => void;
}

export function CategoryTabs({ categories, activeCategory, onSelect }: CategoryTabsProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll the tabs container to keep active tab in view
    useEffect(() => {
        if (activeCategory && scrollContainerRef.current) {
            // Logic to keep headers in view if needed
        }
    }, [activeCategory]);

    return (
        <div ref={scrollContainerRef} className="w-full overflow-x-auto pb-2 scrollbar-hide py-2">
            <div className="flex gap-4 md:gap-8 min-w-max border-b border-gray-200 px-4">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => onSelect(cat.id)}
                        className={cn(
                            "pb-3 text-sm font-bold tracking-widest transition-all uppercase font-sans relative px-2 hover:text-[#C62828]",
                            activeCategory === cat.id
                                ? "text-[#6F8F6A] after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-[#6F8F6A] scale-105"
                                : "text-gray-400"
                        )}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
