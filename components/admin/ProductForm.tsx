"use client";

import { useState } from "react";
import { Product, Category } from "@/types";
import { useRouter } from "next/navigation";
import { Image as ImageIcon, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { saveProductAction } from "@/lib/adminActions";

interface ProductFormProps {
    product?: Product;
    categories: Category[];
}

export function ProductForm({ product, categories }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState<Partial<Product>>(product || {
        id: crypto.randomUUID(), // New ID
        name: "",
        description: "",
        category: categories[0]?.id || "",
        price: 0,
        stock: 0,
        image_url: "",
        active: true,
        sort_order: 100,
        tags: []
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await saveProductAction(formData as Product);
            router.push("/admin/products");
            router.refresh();
        } catch (error) {
            alert("Error saving product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <Link href="/admin/products">
                    <button type="button" className="p-2 hover:bg-gray-100 rounded-lg">
                        <ArrowLeft className="h-6 w-6 text-gray-600" />
                    </button>
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">
                    {product ? "Editar Producto" : "Nuevo Producto"}
                </h1>
                <div className="flex-1" />
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-primary/90 flex items-center gap-2 disabled:opacity-50"
                >
                    <Save size={18} />
                    Guardar
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="grid gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Producto</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                                <textarea
                                    required
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                    rows={3}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2 text-gray-500">$</span>
                                        <input
                                            required
                                            type="number"
                                            min="0"
                                            value={formData.price}
                                            onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                                            className="w-full rounded-lg border border-gray-300 pl-7 pr-3 py-2"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        value={formData.stock}
                                        onChange={e => setFormData({ ...formData, stock: Number(e.target.value) })}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Imagen (URL)</label>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <input
                                    type="url"
                                    value={formData.image_url}
                                    onChange={e => setFormData({ ...formData, image_url: e.target.value })}
                                    placeholder="https://..."
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                                <p className="text-xs text-gray-500 mt-1">Usá una URL de Unsplash o similar.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
                        <select
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        >
                            {categories.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.active}
                                onChange={e => setFormData({ ...formData, active: e.target.checked })}
                                className="rounded text-primary focus:ring-primary h-5 w-5"
                            />
                            <span className="text-gray-900">Activo (Visible en menú)</span>
                        </label>
                    </div>

                    {formData.image_url && (
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-sm font-medium text-gray-700 mb-2">Vista Previa</p>
                            <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                                <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </form>
    );
}
