import "server-only";
import { Category, Product, Settings } from "@/types";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_SETTINGS } from "./mockData";
import {
    getProductsFromSheets,
    getCategoriesFromSheets,
    getSettingsFromSheets,
    addProductToSheet,
    updateProductInSheet,
    deleteProductFromSheet,
    saveSettingsToSheet
} from "./googleSheets";

// Auto-detect if we should use real data
const USE_MOCK = !process.env.GOOGLE_SHEET_ID;

export async function getProducts(): Promise<Product[]> {
    if (USE_MOCK) return MOCK_PRODUCTS;
    try {
        const products = await getProductsFromSheets();
        return products.length > 0 ? products : MOCK_PRODUCTS; // Fallback if sheet empty
    } catch (error) {
        console.error("Failed to fetch products from sheets, falling back to mock", error);
        return MOCK_PRODUCTS;
    }
}

export async function getProductById(id: string): Promise<Product | undefined> {
    const products = await getProducts();
    return products.find(p => p.id === id);
}

export async function getCategories(): Promise<Category[]> {
    if (USE_MOCK) return MOCK_CATEGORIES;
    try {
        return await getCategoriesFromSheets();
    } catch (error) {
        console.error("Failed to fetch categories from sheets, falling back to mock", error);
        return MOCK_CATEGORIES;
    }
}

export async function getSettings(): Promise<Settings> {
    if (USE_MOCK) return MOCK_SETTINGS;
    try {
        return await getSettingsFromSheets();
    } catch (error) {
        console.error("Failed to fetch settings from sheets, falling back to mock", error);
        return MOCK_SETTINGS;
    }
}

// --- Write Operations ---

export async function saveProduct(product: Product): Promise<void> {
    // 1. Update Mock (always good for optimistic UI or fallback)
    const index = MOCK_PRODUCTS.findIndex(p => p.id === product.id);
    if (index >= 0) {
        MOCK_PRODUCTS[index] = product;
    } else {
        MOCK_PRODUCTS.push(product);
    }

    // 2. Update Sheet if connected
    if (!USE_MOCK) {
        try {
            if (index >= 0) {
                await updateProductInSheet(product);
            } else {
                await addProductToSheet(product);
            }
        } catch (e) {
            console.error("Error saving product to sheets", e);
            throw e; // Propagate error so Admin UI knows
        }
    }
}

export async function deleteProduct(productId: string): Promise<void> {
    const index = MOCK_PRODUCTS.findIndex(p => p.id === productId);
    if (index >= 0) MOCK_PRODUCTS.splice(index, 1);

    if (!USE_MOCK) {
        try {
            await deleteProductFromSheet(productId);
        } catch (e) {
            console.error("Error deleting product from sheets", e);
            throw e;
        }
    }
}

export async function saveCategory(category: Category): Promise<void> {
    // Needs similar implementation if allowing category edits in admin
    // For now, mock update only
    const index = MOCK_CATEGORIES.findIndex(c => c.id === category.id);
    if (index >= 0) {
        MOCK_CATEGORIES[index] = category;
    } else {
        MOCK_CATEGORIES.push(category);
    }
}

export async function saveSettings(settings: Settings): Promise<void> {
    Object.assign(MOCK_SETTINGS, settings);

    if (!USE_MOCK) {
        try {
            await saveSettingsToSheet(settings);
        } catch (e) {
            console.error("Error saving settings to sheets", e);
            throw e;
        }
    }
}
