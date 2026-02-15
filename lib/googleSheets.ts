import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import { Category, Product, Settings, Order } from "@/types";

// Config variables
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'); // Fix newlines in env vars
const GOOGLE_SHEET_ID = process.env.GOOGLE_SHEET_ID;

let doc: GoogleSpreadsheet | null = null;

async function getDoc() {
    if (doc) return doc;

    if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
        throw new Error("Missing Google Sheets Credentials");
    }

    const serviceAccountAuth = new JWT({
        email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
        key: GOOGLE_PRIVATE_KEY,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const newDoc = new GoogleSpreadsheet(GOOGLE_SHEET_ID, serviceAccountAuth);
    await newDoc.loadInfo();
    doc = newDoc;
    return doc;
}

// --- Helpers ---
function formatCurrency(val: string): number {
    if (!val) return 0;
    return Number(val.replace(/[^0-9.-]+/g, ""));
}

// --- Products ---
export async function getProductsFromSheets(): Promise<Product[]> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Products'];
    if (!sheet) throw new Error("Sheet 'Products' not found");

    const rows = await sheet.getRows();
    return rows.map(row => ({
        id: row.get('id'),
        name: row.get('name'),
        description: row.get('description') || "",
        category: row.get('category'),
        subcategory: row.get('subcategory') || undefined,
        price: formatCurrency(row.get('price')),
        stock: Number(row.get('stock') || 0),
        image_url: row.get('image_url') || "",
        active: row.get('active') === 'TRUE',
        sort_order: Number(row.get('sort_order') || 999),
        tags: row.get('tags') ? JSON.parse(row.get('tags')) : []
    }));
}

export async function addProductToSheet(product: Product): Promise<void> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Products'];
    if (!sheet) throw new Error("Sheet 'Products' not found");

    await sheet.addRow({
        id: product.id,
        name: product.name,
        description: product.description,
        category: product.category,
        subcategory: product.subcategory || "",
        price: product.price,
        stock: product.stock,
        image_url: product.image_url,
        active: product.active ? 'TRUE' : 'FALSE',
        sort_order: product.sort_order,
        tags: JSON.stringify(product.tags || [])
    });
}

export async function updateProductInSheet(product: Product): Promise<void> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Products'];
    if (!sheet) throw new Error("Sheet 'Products' not found");

    const rows = await sheet.getRows();
    const row = rows.find(r => r.get('id') === product.id);

    if (row) {
        row.assign({
            name: product.name,
            description: product.description,
            category: product.category,
            subcategory: product.subcategory || "",
            price: product.price,
            stock: product.stock,
            image_url: product.image_url,
            active: product.active ? 'TRUE' : 'FALSE',
            sort_order: product.sort_order,
            tags: JSON.stringify(product.tags || [])
        });
        await row.save();
    }
}

export async function deleteProductFromSheet(productId: string): Promise<void> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Products'];
    if (!sheet) throw new Error("Sheet 'Products' not found");

    const rows = await sheet.getRows();
    const row = rows.find(r => r.get('id') === productId);
    if (row) await row.delete();
}


// --- Categories ---
export async function getCategoriesFromSheets(): Promise<Category[]> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Categories'];
    if (!sheet) throw new Error("Sheet 'Categories' not found");

    const rows = await sheet.getRows();
    return rows.map(row => ({
        id: row.get('id'),
        name: row.get('name'),
        sort_order: Number(row.get('sort_order') || 999),
        active: row.get('active') === 'TRUE',
        parent_id: row.get('parent_id') || undefined
    }));
}

// --- Settings ---
export async function getSettingsFromSheets(): Promise<Settings> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Settings'];
    if (!sheet) throw new Error("Sheet 'Settings' not found");

    const rows = await sheet.getRows();
    const settingsMap: any = {};
    rows.forEach(row => {
        settingsMap[row.get('key')] = row.get('value');
    });

    // Default Fallbacks
    return {
        whatsapp_phone: settingsMap['whatsapp_phone'] || "5491100000000",
        opening_hours_json: settingsMap['opening_hours_json'] || "{}",
        min_order: Number(settingsMap['min_order'] || 0),
        delivery_fee: Number(settingsMap['delivery_fee'] || 0),
        mp_link: settingsMap['mp_link'] || "",
        message_template: settingsMap['message_template'] || "Hola, quiero pedir: %ITEMS%",
        is_open_override: settingsMap['is_open_override'] === 'TRUE'
    };
}

export async function saveSettingsToSheet(settings: Settings): Promise<void> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Settings'];
    if (!sheet) throw new Error("Sheet 'Settings' not found");

    const rows = await sheet.getRows();

    // We update rows by key, or add if missing
    const keys = Object.keys(settings) as Array<keyof Settings>;

    for (const key of keys) {
        let val = settings[key];
        if (typeof val !== 'string') val = String(val); // Convert numbers/bools to string
        if (key === 'is_open_override') val = settings[key] ? 'TRUE' : 'FALSE';

        const row = rows.find(r => r.get('key') === key);
        if (row) {
            row.assign({ value: val });
            await row.save();
        } else {
            await sheet.addRow({ key, value: val });
        }
    }
}

// --- Orders ---
export async function createOrderInSheets(order: Order): Promise<boolean> {
    const doc = await getDoc();
    const sheet = doc.sheetsByTitle['Orders'];
    if (!sheet) throw new Error("Sheet 'Orders' not found");

    await sheet.addRow({
        id: order.id,
        created_at: order.created_at,
        customer_name: order.customer_name,
        customer_phone: order.customer_phone,
        delivery_type: order.delivery_type,
        address: order.address || "",
        neighborhood: order.neighborhood || "",
        reference: order.reference || "",
        payment_method: order.payment_method,
        items_json: order.items_json,
        notes: order.notes || "",
        subtotal: order.subtotal,
        delivery_fee: order.delivery_fee,
        total: order.total,
        status: order.status
    });
    return true;
}
