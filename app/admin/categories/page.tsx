import { getCategories } from "@/lib/dataService";
import { CategoryManager } from "@/components/admin/CategoryManager"; // Client component

export default async function CategoriesPage() {
    const categories = await getCategories();

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Categorías</h1>
            <CategoryManager initialCategories={categories} />
        </div>
    );
}
