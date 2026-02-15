"use server";

import { saveProduct as saveProductService, deleteProduct as deleteProductService, saveSettings as saveSettingsService, saveCategory as saveCategoryService } from "@/lib/dataService";
import { Product, Settings, Category } from "@/types";
import { revalidatePath } from "next/cache";

export async function saveProductAction(product: Product) {
    await saveProductService(product);
    revalidatePath("/admin/products");
    revalidatePath("/"); // Update home menu
}

export async function deleteProductAction(productId: string) {
    await deleteProductService(productId);
    revalidatePath("/admin/products");
    revalidatePath("/");
}

export async function saveSettingsAction(settings: Settings) {
    await saveSettingsService(settings);
    revalidatePath("/admin/settings");
    revalidatePath("/cart");
    revalidatePath("/checkout");
}

export async function saveCategoryAction(category: Category) {
    await saveCategoryService(category);
    revalidatePath("/admin/categories");
    revalidatePath("/");
}
