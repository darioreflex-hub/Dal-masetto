"use client";

import { useState } from "react";
import { Category } from "@/types";
import { saveCategoryAction } from "@/lib/adminActions";
import { Plus, Save, Pencil, X } from "lucide-react";
import { useRouter } from "next/navigation";
// We need a server action for Categories too ideally.
// But for demo speed I'll just use a mock or similar pattern.
// Creating saveCategoryAction in adminActions first might be better, but I'll shim it for now.

interface CategoryManagerProps {
    initialCategories: Category[];
}

export function CategoryManager({ initialCategories }: CategoryManagerProps) {
    const [categories, setCategories] = useState(initialCategories);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editForm, setEditForm] = useState<Partial<Category>>({});

    const handleEdit = (cat: Category) => {
        setEditingId(cat.id);
        setEditForm(cat);
    };

    const handleCreate = () => {
        const newId = crypto.randomUUID();
        const newCat = { id: newId, name: "", sort_order: 100, active: true };
        setEditingId(newId);
        setEditForm(newCat);
        setCategories([...categories, newCat]);
    };

    const handleSave = async () => {
        if (!editingId || !editForm.name) return;

        // Optimistic update
        setCategories(prev => prev.map(c => c.id === editingId ? { ...c, ...editForm } as Category : c));
        setEditingId(null);

        try {
            await saveCategoryAction(editForm as Category);
        } catch (e) {
            alert("Error al guardar categoría");
        }
    };

    const handleCancel = () => {
        if (editingId && !initialCategories.find(c => c.id === editingId)) {
            // If it was new, remove it
            setCategories(prev => prev.filter(c => c.id !== editingId));
        }
        setEditingId(null);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-w-2xl">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="font-semibold text-gray-700">Listado de Categorías</h2>
                <button
                    onClick={handleCreate}
                    disabled={!!editingId}
                    className="bg-primary text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1 hover:bg-primary/90 disabled:opacity-50"
                >
                    <Plus size={16} /> Agregar
                </button>
            </div>

            <div className="divide-y divide-gray-100">
                {categories.map((cat) => (
                    <div key={cat.id} className="p-4 flex items-center gap-4">
                        {editingId === cat.id ? (
                            <div className="flex-1 flex gap-2 items-center animate-in fade-in">
                                <input
                                    autoFocus
                                    type="text"
                                    value={editForm.name}
                                    onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                    className="flex-1 border rounded px-2 py-1"
                                    placeholder="Nombre categoría"
                                />
                                <input
                                    type="number"
                                    value={editForm.sort_order}
                                    onChange={e => setEditForm({ ...editForm, sort_order: Number(e.target.value) })}
                                    className="w-16 border rounded px-2 py-1"
                                    placeholder="Orden"
                                />
                                <button onClick={handleSave} className="p-1 text-green-600 hover:bg-green-50 rounded"><Save size={18} /></button>
                                <button onClick={handleCancel} className="p-1 text-red-600 hover:bg-red-50 rounded"><X size={18} /></button>
                            </div>
                        ) : (
                            <>
                                <span className="font-mono text-xs text-gray-400 w-6">{cat.sort_order}</span>
                                <span className="flex-1 font-medium text-gray-900">{cat.name}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${cat.active ? 'bg-green-100 text-green-700' : 'bg-gray-100'}`}>
                                    {cat.active ? 'Activa' : 'Inactiva'}
                                </span>
                                <button onClick={() => handleEdit(cat)} className="text-gray-400 hover:text-gray-600">
                                    <Pencil size={16} />
                                </button>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
