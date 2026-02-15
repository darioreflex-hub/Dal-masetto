"use client";

import { Category, Product } from "@/types";
import { useState, useEffect, useMemo } from "react";
import { ProductCard } from "./ProductCard";
import { CategoryTabs } from "./CategoryTabs";
import { SearchBar } from "./SearchBar";
import { cn } from "@/lib/utils";

interface MenuInterfaceProps {
    categories: Category[];
    products: Product[];
}

const CATEGORY_ORDER = [
    "pizzas",
    "calzones",
    "empanadas",
    "milanesas",
    "carnes",
    "guisos",
    "pastas",
    "salsas",
    "sandwiches", // "Entre Panes"
    "ensaladas",
    "infantil",
    "guarniciones",
    "postres",
    "bebidas",
    "vinos",
    "cafeteria",
    "adicionales"
];

export function MenuInterface({ categories, products }: MenuInterfaceProps) {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    // Group products by category
    const productsByCategory = useMemo(() => {
        const grouped: Record<string, Product[]> = {};

        // Sort categories according to defined order
        const sortedCategories = [...categories].sort((a, b) => {
            const indexA = CATEGORY_ORDER.indexOf(a.id);
            const indexB = CATEGORY_ORDER.indexOf(b.id);
            return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
        });

        sortedCategories.forEach(cat => {
            const catProducts = products.filter(p => p.category === cat.id);
            if (catProducts.length > 0) {
                // Filter by search query if exists
                if (searchQuery.trim()) {
                    const query = searchQuery.toLowerCase();
                    const filtered = catProducts.filter(p =>
                        p.name.toLowerCase().includes(query) ||
                        p.description?.toLowerCase().includes(query)
                    );
                    if (filtered.length > 0) {
                        grouped[cat.id] = filtered.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
                    }
                } else {
                    grouped[cat.id] = catProducts.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
                }
            }
        });
        return grouped;
    }, [products, categories, searchQuery]);

    // Handle Scroll to Section
    const handleCategorySelect = (categoryId: string) => {
        setActiveCategory(categoryId);
        if (categoryId === "all") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const element = document.getElementById(`category-${categoryId}`);
        if (element) {
            const yOffset = -180; // Offset for sticky headers
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    // Scroll Spy to update active category
    useEffect(() => {
        const handleScroll = () => {
            let currentSection = "all";

            if (window.scrollY < 300) {
                setActiveCategory("all");
                return;
            }

            for (const catId of Object.keys(productsByCategory)) {
                const element = document.getElementById(`category-${catId}`);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top >= 0 && rect.top < 300) {
                        currentSection = catId;
                        break;
                    }
                    if (rect.top < 0 && rect.bottom > 200) {
                        currentSection = catId;
                    }
                }
            }
            setActiveCategory(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [productsByCategory]);


    // Flattened categories ensuring order and existence
    const displayCategories = categories
        .filter(c => Object.keys(productsByCategory).includes(c.id))
        .sort((a, b) => {
            const indexA = CATEGORY_ORDER.indexOf(a.id);
            const indexB = CATEGORY_ORDER.indexOf(b.id);
            return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
        });

    return (
        <div className="container mx-auto px-4">
            {/* Search & Tabs */}
            <div className="sticky top-[95px] z-40 bg-[#F5F5F3]/95 backdrop-blur pt-2 pb-6 mb-8 border-b border-gray-200/50 shadow-sm md:shadow-none">
                <div className="mb-4 max-w-xl mx-auto">
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>
                <CategoryTabs
                    categories={displayCategories}
                    activeCategory={activeCategory}
                    onSelect={handleCategorySelect}
                />
            </div>

            {/* Product Sections */}
            <div className="flex flex-col gap-16 pb-20">
                {displayCategories.map(cat => (
                    <section key={cat.id} id={`category-${cat.id}`} className="scroll-mt-48">
                        <div className="text-center mb-8">
                            <h3 className="font-serif text-3xl md:text-4xl text-soft-black uppercase tracking-wider inline-block border-b-2 border-[#6F8F6A] pb-2 px-8">
                                {cat.name}
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                            {productsByCategory[cat.id]?.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                ))}

                {Object.keys(productsByCategory).length === 0 && (
                    <div className="col-span-full text-center py-20">
                        <p className="text-gray-400 font-serif italic text-xl">Lo sentimos, no encontramos productos.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
