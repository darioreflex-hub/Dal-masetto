import { getProductById, getCategories } from "@/lib/dataService";
import { ProductForm } from "@/components/admin/ProductForm";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/dataService"; // We need getProductById

export default async function EditProductPage({ params }: { params: { id: string } }) {
    // We need to implement getProductById or just fetch all and find
    const products = await getProducts();
    const product = products.find(p => p.id === params.id);
    const categories = await getCategories();

    if (!product) {
        notFound();
    }

    return (
        <div>
            <ProductForm product={product} categories={categories} />
        </div>
    );
}
