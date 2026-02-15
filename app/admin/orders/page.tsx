import { ClipboardList } from "lucide-react";

export default function OrdersPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Pedidos</h1>

            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ClipboardList className="h-8 w-8 text-blue-500" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Historial de Pedidos</h2>
                <p className="text-gray-500 max-w-md mx-auto">
                    Esta función requiere conectar Google Sheets para persistir los pedidos.
                    Los pedidos actuales se envían directamente a WhatsApp.
                </p>
            </div>
        </div>
    );
}
