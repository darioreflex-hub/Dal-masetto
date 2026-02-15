"use client";

import { useState } from "react";
import { Settings } from "@/types";
import { saveSettingsAction } from "@/lib/adminActions";
import { Save } from "lucide-react";

interface SettingsFormProps {
    settings: Settings;
}

export function SettingsForm({ settings }: SettingsFormProps) {
    const [formData, setFormData] = useState<Settings>(settings);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await saveSettingsAction(formData);
            alert("Configuración guardada");
        } catch (error) {
            alert("Error al guardar");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold mb-4">Datos del Negocio</h2>
                <div className="grid gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Pedidos (Internacional)</label>
                        <input
                            type="text"
                            value={formData.whatsapp_phone}
                            onChange={e => setFormData({ ...formData, whatsapp_phone: e.target.value })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            placeholder="54911..."
                        />
                        <p className="text-xs text-gray-500 mt-1">Sin espacios ni guiones. Ej: 5491151267142</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Template de Mensaje</label>
                        <textarea
                            value={formData.message_template}
                            onChange={e => setFormData({ ...formData, message_template: e.target.value })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            rows={2}
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold mb-4">Delivery y Pagos</h2>
                <div className="grid gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Costo de Envío ($)</label>
                        <input
                            type="number"
                            value={formData.delivery_fee}
                            onChange={e => setFormData({ ...formData, delivery_fee: Number(e.target.value) })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mínimo de Compra ($)</label>
                        <input
                            type="number"
                            value={formData.min_order}
                            onChange={e => setFormData({ ...formData, min_order: Number(e.target.value) })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Link Mercado Pago (Alias/Link)</label>
                        <input
                            type="text"
                            value={formData.mp_link}
                            onChange={e => setFormData({ ...formData, mp_link: e.target.value })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold mb-4">Control de Local</h2>
                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="isOpen"
                            checked={formData.is_open_override === undefined}
                            onChange={() => setFormData({ ...formData, is_open_override: undefined })}
                            className="text-primary focus:ring-primary h-4 w-4"
                        />
                        <span>Automático (Según Horarios)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="isOpen"
                            checked={formData.is_open_override === true}
                            onChange={() => setFormData({ ...formData, is_open_override: true })}
                            className="text-primary focus:ring-primary h-4 w-4"
                        />
                        <span className="text-green-600 font-medium">Siempre Abierto</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="isOpen"
                            checked={formData.is_open_override === false}
                            onChange={() => setFormData({ ...formData, is_open_override: false })}
                            className="text-primary focus:ring-primary h-4 w-4"
                        />
                        <span className="text-red-600 font-medium">Cerrado Manualmente</span>
                    </label>
                </div>
                <p className="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded">
                    Horarios JSON: {JSON.stringify(JSON.parse(formData.opening_hours_json || "{}")).substring(0, 50)}...
                    (Edición de horarios complejos pendiente)
                </p>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 flex items-center justify-center gap-2"
            >
                <Save size={20} />
                Guardar Configuración
            </button>
        </form>
    );
}
