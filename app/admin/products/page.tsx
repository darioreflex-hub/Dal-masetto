import { getProducts } from "@/lib/dataService";
import Link from "next/link";
import Image from "next/image";
import { Copy, Plus, MoreHorizontal, Pencil, Trash } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default async function AdminProductsPage() {
    const products = await getProducts();

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Productos</h1>
                <Link href="/admin/products/new">
                    <button className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 flex items-center gap-2">
                        <Plus size={18} />
                        Nuevo Producto
                    </button>
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 font-medium text-gray-500">Producto</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Categoría</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Precio</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Stock</th>
                                <th className="px-6 py-4 font-medium text-gray-500">Estado</th>
                                <th className="px-6 py-4 font-medium text-gray-500 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 relative rounded-md overflow-hidden bg-gray-100 shrink-0">
                                                <Image src={product.image_url} alt={product.name} fill className="object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{product.name}</p>
                                                <p className="text-gray-500 text-xs truncate max-w-[200px]">{product.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 capitalize">{product.category}</td>
                                    <td className="px-6 py-4 text-gray-900 font-medium">{formatCurrency(product.price)}</td>
                                    <td className="px-6 py-4 text-gray-600">{product.stock}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${product.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                            {product.active ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/admin/products/${product.id}`}>
                                                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                                                    <Pencil size={16} />
                                                </button>
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
