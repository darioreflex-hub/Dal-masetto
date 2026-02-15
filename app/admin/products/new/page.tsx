import { getCategories } from "@/lib/dataService";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProductPage() {
    const categories = await getCategories();

    return (
        <div>
            <ProductForm categories={categories} />
        </div>
    );
}
