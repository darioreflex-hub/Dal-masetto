import { getProducts, getCategories, getSettings } from "@/lib/dataService";
import Link from "next/link";
import { Pizza, ListOrdered, Settings } from "lucide-react";

export default async function AdminDashboard() {
    const products = await getProducts();
    const categories = await getCategories();
    const settings = await getSettings();

    const stats = [
        { label: "Productos", value: products.length, icon: Pizza, href: "/admin/products", color: "bg-orange-100 text-orange-600" },
        { label: "Categorías", value: categories.length, icon: ListOrdered, href: "/admin/categories", color: "bg-blue-100 text-blue-600" },
        { label: "Configuración", value: "Activo", icon: Settings, href: "/admin/settings", color: "bg-gray-100 text-gray-600" },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <Link key={stat.label} href={stat.href}>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer flex items-center gap-4">
                            <div className={`p-4 rounded-full ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold mb-4">Estado del Sistema</h2>
                <div className="text-sm text-gray-600 space-y-2">
                    <p>Modo de Datos: <span className="font-mono bg-yellow-100 px-2 py-0.5 rounded text-yellow-800">MOCK (Demo)</span></p>
                    <p>WhatsApp Destino: <span className="font-medium">{settings.whatsapp_phone}</span></p>
                    <p>Costo Envío: <span className="font-medium">${settings.delivery_fee}</span></p>
                </div>
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                    <p><strong>Nota:</strong> En esta demo, los cambios que hagas en el panel de admin se guardan en memoria y se perderán al reiniciar el servidor, a menos que conectes Google Sheets.</p>
                </div>
            </div>
        </div>
    );
}
