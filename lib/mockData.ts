import { Category, Product, Settings } from "@/types";

export const MOCK_SETTINGS: Settings = {
    whatsapp_phone: "5491112345678",
    opening_hours_json: JSON.stringify({
        Mon: { open: "18:00", close: "23:30" },
        Tue: { open: "18:00", close: "23:30" },
        Wed: { open: "18:00", close: "23:30" },
        Thu: { open: "18:00", close: "23:30" },
        Fri: { open: "18:00", close: "00:30" },
        Sat: { open: "18:00", close: "00:30" },
        Sun: { open: "18:00", close: "23:30" }
    }),
    min_order: 8000,
    delivery_fee: 1500,
    mp_link: "https://link.mercadopago.com.ar/dalmasetto",
    message_template: "Hola Dal Masetto! Quiero confirmar este pedido:",
};

export const MOCK_CATEGORIES: Category[] = [
    { id: "pizzas", name: "Pizzas", sort_order: 1, active: true },
    { id: "calzones", name: "Calzones", sort_order: 2, active: true },
    { id: "empanadas", name: "Empanadas", sort_order: 3, active: true },
    { id: "milanesas", name: "Milanesas", sort_order: 4, active: true },
    { id: "carnes", name: "Carnes", sort_order: 5, active: true },
    { id: "guisos", name: "Guisos", sort_order: 6, active: true },
    { id: "pastas", name: "Pastas", sort_order: 7, active: true },
    { id: "salsas", name: "Salsas (Para Pastas)", sort_order: 8, active: true },
    { id: "sandwiches", name: "Entre Panes", sort_order: 9, active: true },
    { id: "ensaladas", name: "Ensaladas", sort_order: 10, active: true },
    { id: "guarniciones", name: "Guarniciones", sort_order: 11, active: true },
    { id: "infantil", name: "Menú Infantil", sort_order: 12, active: true },
    { id: "entradas", name: "Entradas", sort_order: 13, active: true },
    { id: "postres", name: "Postres", sort_order: 14, active: true },
    { id: "bebidas", name: "Bebidas", sort_order: 15, active: true },
    { id: "vinos", name: "Vinos y Espumantes", sort_order: 16, active: true },
    { id: "cafeteria", name: "Cafetería", sort_order: 17, active: true },
    { id: "adicionales", name: "Adicionales", sort_order: 99, active: true },
];

export const MOCK_PRODUCTS: Product[] = [
    // --- PIZZAS AL MOLDE ---
    {
        id: "pam-01", name: "Mozzarella (Molde)", description: "Salsa de tomate, 400grs de mozzarella, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 19000, stock: 999, active: true, sort_order: 10,
        image_url: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-02", name: "Mozzarella Extra Queso (Molde)", description: "Salsa de tomate, 600grs de mozzarella, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 21000, stock: 999, active: true, sort_order: 11,
        image_url: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&q=80&w=800", tags: ["Extra Queso"]
    },
    {
        id: "pam-03", name: "Especial (Molde)", description: "Salsa de tomate, mozzarella, jamón cocido, morrones asados, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 25000, stock: 999, active: true, sort_order: 12,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-04", name: "Pepperoni (Molde)", description: "Salsa de tomates, mozzarella, pepperoni, aceitunas y oliva.",
        category: "pizzas", subcategory: "Al Molde", price: 23000, stock: 999, active: true, sort_order: 13,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-05", name: "Napolitana (Molde)", description: "Salsa de tomate, mozzarella, tomate, ajo y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 21000, stock: 999, active: true, sort_order: 14,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-06", name: "Jamón Crudo y Rúcula (Molde)", description: "Salsa de tomate, mozzarella, parmesano italiano, jamón crudo, rúcula y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 24000, stock: 999, active: true, sort_order: 15,
        image_url: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-07", name: "5 Quesos (Molde)", description: "Salsa de tomate, mozzarella, queso azul, mascarpone, parmesano y tybo.",
        category: "pizzas", subcategory: "Al Molde", price: 26000, stock: 999, active: true, sort_order: 16,
        image_url: "https://images.unsplash.com/photo-1573821663912-6df460f9c684?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-08", name: "Queso Azul (Molde)", description: "Salsa de tomate, mozzarella, queso azul y orégano.",
        category: "pizzas", subcategory: "Al Molde", price: 22000, stock: 999, active: true, sort_order: 17,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-09", name: "Fugazzeta Rellena (Molde)", description: "1kg de mozzarella, cebolla, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 30500, stock: 999, active: true, sort_order: 18,
        image_url: "https://images.unsplash.com/photo-1563296291-a67b55452f55?auto=format&fit=crop&q=80&w=800", tags: ["XXL"]
    },
    {
        id: "pam-10", name: "Vegana (Molde)", description: "Salsa de tomate, mozzarella vegana, albahaca y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 23000, stock: 999, active: true, sort_order: 19,
        image_url: "https://images.unsplash.com/photo-1627909772861-1ffdc3a19fc2?auto=format&fit=crop&q=80&w=800", tags: ["Vegano"]
    },
    {
        id: "pam-11", name: "Provolone (Molde)", description: "Salsa de tomate, mozzarella, provolone, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 23000, stock: 999, active: true, sort_order: 20,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-12", name: "De Cancha (Molde)", description: "Salsa de tomate, ajo y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 16500, stock: 999, active: true, sort_order: 21,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pam-13", name: "Anchoas (Molde)", description: "Salsa de tomate, anchoas y aceitunas.",
        category: "pizzas", subcategory: "Al Molde", price: 19000, stock: 999, active: true, sort_order: 22,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },

    // --- PIZZAS A LA PIEDRA ---
    {
        id: "pap-01", name: "Mozzarella (Piedra)", description: "Salsa de tomate, mozzarella, orégano y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 17000, stock: 999, active: true, sort_order: 30,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-02", name: "Jamón y Morrones (Piedra)", description: "Salsa de tomate, mozzarella, jamón cocido, morrones asados, orégano y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 21000, stock: 999, active: true, sort_order: 31,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-03", name: "Pepperoni (Piedra)", description: "Salsa de tomates, mozzarella, pepperoni, aceitunas y oliva.",
        category: "pizzas", subcategory: "A la Piedra", price: 21000, stock: 999, active: true, sort_order: 32,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-04", name: "Jamón Crudo y Rúcula (Piedra)", description: "Salsa de tomate, mozzarella, parmesano italiano, jamón crudo, rúcula y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 22500, stock: 999, active: true, sort_order: 33,
        image_url: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-05", name: "Napolitana (Piedra)", description: "Salsa de tomate, mozzarella, tomate, ajo y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 20000, stock: 999, active: true, sort_order: 34,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-06", name: "5 Quesos (Piedra)", description: "Salsa de tomate, mozzarella, queso azul, mascarpone, parmesano y tybo.",
        category: "pizzas", subcategory: "A la Piedra", price: 24000, stock: 999, active: true, sort_order: 35,
        image_url: "https://images.unsplash.com/photo-1573821663912-6df460f9c684?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-07", name: "Queso Azul (Piedra)", description: "Salsa de tomate, mozzarella, queso azul y orégano.",
        category: "pizzas", subcategory: "A la Piedra", price: 21000, stock: 999, active: true, sort_order: 36,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-08", name: "Fugazza y Mozzarella (Piedra)", description: "Cebolla, mozzarella, orégano y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 19000, stock: 999, active: true, sort_order: 37,
        image_url: "https://images.unsplash.com/photo-1563296291-a67b55452f55?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-09", name: "Fugazza con Jamón (Piedra)", description: "Cebolla, mozzarella, jamón, orégano y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 20000, stock: 999, active: true, sort_order: 38,
        image_url: "https://images.unsplash.com/photo-1563296291-a67b55452f55?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-10", name: "Provolone (Piedra)", description: "Salsa de tomate, mozzarella, provolone, orégano y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 21000, stock: 999, active: true, sort_order: 39,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-11", name: "De Cancha (Piedra)", description: "Salsa de tomate, ajo y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 15500, stock: 999, active: true, sort_order: 40,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "pap-12", name: "Anchoas (Piedra)", description: "Salsa de tomate, anchoas y aceitunas.",
        category: "pizzas", subcategory: "A la Piedra", price: 17000, stock: 999, active: true, sort_order: 41,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },

    // --- PIZZAS NEW YORK ---
    {
        id: "ny-01", name: "Mozzarella (New York)", description: "Salsa de tomate, mozzarella, orégano y aceitunas. (Estilo NY)",
        category: "pizzas", subcategory: "New York", price: 28000, stock: 999, active: true, sort_order: 50,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: ["Estilo NY"]
    },
    {
        id: "ny-02", name: "Pepperoni (New York)", description: "Salsa de tomates, mozzarella, pepperoni, aceitunas y oliva. (Estilo NY)",
        category: "pizzas", subcategory: "New York", price: 34500, stock: 999, active: true, sort_order: 51,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: ["Estilo NY", "Recomendado"]
    },

    // --- PIZZAS AL CORTE / PORCIONES ---
    {
        id: "cor-01", name: "Porción de Mozzarella", description: "Salsa de tomate, mozzarella, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 3000, stock: 999, active: true, sort_order: 60,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cor-02", name: "Porción de Cancha", description: "Salsa de tomate, ajo y aceitunas.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 3000, stock: 999, active: true, sort_order: 61,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cor-03", name: "Porción de Anchoas", description: "Salsa de tomate, anchoas y aceitunas.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 3000, stock: 999, active: true, sort_order: 62,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cor-04", name: "Porción Mozzarella Extra Queso", description: "Salsa de tomate, mozzarella, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 3500, stock: 999, active: true, sort_order: 63,
        image_url: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&q=80&w=800", tags: ["Extra Queso"]
    },
    {
        id: "cor-05", name: "Porción Especial", description: "Variedades: Jamón y Morrones, 5 Quesos, Pepperoni, Provolone, Napolitana, Crudo y Rúcula, Vegana.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 3500, stock: 999, active: true, sort_order: 64,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cor-06", name: "Porción Fugazzeta Rellena", description: "Mozzarella, cebolla, orégano y aceitunas.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 5500, stock: 999, active: true, sort_order: 65,
        image_url: "https://images.unsplash.com/photo-1563296291-a67b55452f55?auto=format&fit=crop&q=80&w=800", tags: ["Rellena"]
    },
    {
        id: "ny-sl-01", name: "Slice Mozzarella (NY Style)", description: "Porción estilo New York.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 4500, stock: 999, active: true, sort_order: 66,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800", tags: ["Estilo NY"]
    },
    {
        id: "ny-sl-02", name: "Slice Pepperoni (NY Style)", description: "Porción estilo New York con Pepperoni.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 6000, stock: 999, active: true, sort_order: 67,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: ["Estilo NY"]
    },

    // --- FAINA ---
    {
        id: "fai-01", name: "Fainá Común", description: "Porción.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 2000, stock: 999, active: true, sort_order: 70,
        image_url: "https://images.unsplash.com/photo-1600799723225-b46187644913?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "fai-02", name: "Fainá Rellena", description: "Porción rellena.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 3000, stock: 999, active: true, sort_order: 71,
        image_url: "https://images.unsplash.com/photo-1600799723225-b46187644913?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "fai-03", name: "Fainá Verdeo", description: "Porción con verdeo.",
        category: "pizzas", subcategory: "Al Corte / Porciones", price: 3000, stock: 999, active: true, sort_order: 72,
        image_url: "https://images.unsplash.com/photo-1600799723225-b46187644913?auto=format&fit=crop&q=80&w=800", tags: []
    },

    // --- NAPOLETANAS ---
    {
        id: "nap-01", name: "Margarita (Napoletana)", description: "Salsa de tomate italiano, fior di latte, parmesano italiano, albahaca fresca y oliva italiano.",
        category: "pizzas", subcategory: "Napoletana", price: 17000, stock: 999, active: true, sort_order: 80,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800", tags: ["Individual"]
    },
    {
        id: "nap-02", name: "Especial (Napoletana)", description: "Salsa de tomate italiano, jamón cocido, parmesano italiano, mozzarella, crema de morrones, perejil y oliva italiano.",
        category: "pizzas", subcategory: "Napoletana", price: 17000, stock: 999, active: true, sort_order: 81,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: ["Individual"]
    },
    {
        id: "nap-10", name: "Vegana (Napoletana)", description: "Salsa de tomate italiana, mozzarella vegana, albahaca y oliva italiano.",
        category: "pizzas", subcategory: "Napoletana", price: 17000, stock: 999, active: true, sort_order: 89,
        image_url: "https://images.unsplash.com/photo-1627909772861-1ffdc3a19fc2?auto=format&fit=crop&q=80&w=800", tags: ["Individual", "Vegano"]
    },

    // --- CALZONES ---
    {
        id: "cal-01", name: "Calzone Especial", description: "Jamón cocido, mozarella, tomate, huevo, parmesano y ajo.",
        category: "calzones", subcategory: "A la Piedra", price: 22500, stock: 999, active: true, sort_order: 90,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cal-02", name: "Calzone Pepperoni", description: "Pepperoni, mozarella, parmesano y albahaca.",
        category: "calzones", subcategory: "A la Piedra", price: 23000, stock: 999, active: true, sort_order: 91,
        image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cal-03", name: "Calzone Queso Azul", description: "Queso azul, mozzarella, cebolla y parmesano.",
        category: "calzones", subcategory: "A la Piedra", price: 23000, stock: 999, active: true, sort_order: 92,
        image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cal-04", name: "Calzone Fugazzeta", description: "Mozzarella, cebolla y parmesano.",
        category: "calzones", subcategory: "A la Piedra", price: 21000, stock: 999, active: true, sort_order: 93,
        image_url: "https://images.unsplash.com/photo-1563296291-a67b55452f55?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "cal-05", name: "Calzone Fugazzeta Especial", description: "Mozzarella, jamón, cebolla y parmesano.",
        category: "calzones", subcategory: "A la Piedra", price: 22500, stock: 999, active: true, sort_order: 94,
        image_url: "https://images.unsplash.com/photo-1563296291-a67b55452f55?auto=format&fit=crop&q=80&w=800", tags: []
    },

    // --- EMPANADAS ---
    {
        id: "emp-01", name: "Carne Cortada a Cuchillo", description: "Al horno o frita.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 100,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "emp-02", name: "Pollo", description: "Al horno o frita.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 101,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "emp-03", name: "Jamón y Queso", description: "Al horno o frita.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 102,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "emp-04", name: "Acelga", description: "Al horno o frita.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 103,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "emp-05", name: "Onion Cheese Burger", description: "Sabor hamburguesa. Al horno o frita.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 104,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: ["Nuevo"]
    },
    {
        id: "emp-06", name: "Pastel de Papas", description: "Al horno o frita.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 105,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: []
    },
    {
        id: "emp-07", name: "Chorizo a la Pomarola", description: "Al horno o frita.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 106,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: ["Picante"]
    },
    {
        id: "emp-08", name: "Empanadas Random", description: "Consultar variedad del mes.",
        category: "empanadas", price: 3000, stock: 999, active: true, sort_order: 107,
        image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: ["Sorpresa"]
    },

    // --- PASTAS ---
    { id: "pst-01", name: "Righattoni", description: "Pasta seca. Elegir salsa aparte.", category: "pastas", subcategory: "Secas", price: 15000, stock: 999, active: true, sort_order: 110, image_url: "https://images.unsplash.com/photo-1551183053-bf91b1d31162?auto=format&fit=crop&q=80&w=800", tags: [] },
    { id: "pst-02", name: "Fettuccine", description: "Pasta seca. Elegir salsa aparte.", category: "pastas", subcategory: "Secas", price: 15000, stock: 999, active: true, sort_order: 111, image_url: "https://images.unsplash.com/photo-1551183053-bf91b1d31162?auto=format&fit=crop&q=80&w=800", tags: [] },
    { id: "pst-03", name: "Ñoquis", description: "Frescas artesanales. Elegir salsa aparte.", category: "pastas", subcategory: "Frescas Artesanales Clásicas", price: 13000, stock: 999, active: true, sort_order: 112, image_url: "https://images.unsplash.com/photo-1551183053-bf91b1d31162?auto=format&fit=crop&q=80&w=800", tags: [] },

    // --- SALSAS ---
    { id: "sls-01", name: "Salsa Filetto / Crema / Blanca / Rosa", description: "Salsas clásicas. Aclarar elección en notas.", category: "salsas", subcategory: "Clásicas (Sin Cargo)", price: 0, stock: 999, active: true, sort_order: 130, image_url: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&q=80&w=800", tags: [] },

    // --- ENTRADAS ---
    { id: "ent-01", name: "Brusqueta Toscana", category: "entradas", price: 8000, stock: 100, active: true, sort_order: 150, image_url: "https://images.unsplash.com/photo-1572695157369-a86961da8591?auto=format&fit=crop&q=80&w=800", tags: [], description: "" },

    // --- MILANESAS ---
    { id: "mil-01", name: "Milanesa de Ternera/Pollo", description: "Con fritas, puré o ensalada mixta.", category: "milanesas", price: 20000, stock: 999, active: true, sort_order: 160, image_url: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "mil-02", name: "Milanesa Napolitana", description: "Con fritas, puré o ensalada mixta.", category: "milanesas", price: 23000, stock: 999, active: true, sort_order: 161, image_url: "https://images.unsplash.com/photo-1599951360341-1317d74db789?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "mil-03", name: "Milanesa a Caballo", description: "Con fritas, huevo frito.", category: "milanesas", price: 21000, stock: 999, active: true, sort_order: 162, image_url: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "mil-04", name: "Milanesa Napolitana XXL (Para 2)", description: "Para 2 personas. Acompañada de papas fritas a caballo.", category: "milanesas", price: 37000, stock: 999, active: true, sort_order: 163, image_url: "https://images.unsplash.com/photo-1599951360341-1317d74db789?auto=format&fit=crop&q=80&w=800", tags: ["Para Compartir"], subcategory: "" },
    { id: "mil-05", name: "Sandwich de Milanesa XXL (Para 3)", description: "Gigante. Mozzarella, jamón, lechuga, tomate. Con pan de pizza. Papas fritas a caballo (4 huevos).", category: "sandwiches", price: 42000, stock: 999, active: true, sort_order: 164, image_url: "https://images.unsplash.com/photo-1598516086884-a1690a612501?auto=format&fit=crop&q=80&w=800", tags: ["Para Compartir", "Bomba"], subcategory: "" },

    // --- CARNES ---
    { id: "car-01", name: "Bife Grillé", description: "Con fritas, puré o ensalada mixta.", category: "carnes", price: 20000, stock: 999, active: true, sort_order: 170, image_url: "https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "car-02", name: "Vacío al Horno", description: "Con fritas, puré o ensalada mixta.", category: "carnes", price: 22000, stock: 999, active: true, sort_order: 171, image_url: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "car-03", name: "Matambre a la Pizza", description: "Con fritas, puré o ensalada mixta.", category: "carnes", price: 20000, stock: 999, active: true, sort_order: 172, image_url: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "car-04", name: "Costillitas de Cerdo a la Riojana", description: "Con fritas, puré o ensalada mixta.", category: "carnes", price: 20000, stock: 999, active: true, sort_order: 173, image_url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "car-05", name: "Pollo Grillé", description: "Con fritas, puré o ensalada mixta.", category: "carnes", price: 18000, stock: 999, active: true, sort_order: 174, image_url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },

    // --- GUISOS ---
    { id: "gui-01", name: "Guiso de Lentejas", description: "", category: "guisos", price: 18000, stock: 999, active: true, sort_order: 180, image_url: "https://images.unsplash.com/photo-1547592166-23acbe340715?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "gui-02", name: "Ternerita", description: "", category: "guisos", price: 20000, stock: 999, active: true, sort_order: 181, image_url: "https://images.unsplash.com/photo-1547592166-23acbe340715?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },

    // --- ENSALADAS ---
    { id: "ens-01", name: "Caesar", description: "Mix de lechugas, croutones, parmesano y aderezo caesar.", category: "ensaladas", price: 13500, stock: 999, active: true, sort_order: 190, image_url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "ens-02", name: "Caesar con Pollo", description: "Mix de lechugas, croutones, parmesano, pollo y aderezo caesar.", category: "ensaladas", price: 15500, stock: 999, active: true, sort_order: 191, image_url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "ens-03", name: "Cicciano", description: "Arroz, pollo, huevo duro, jamón cocido y queso.", category: "ensaladas", price: 16500, stock: 999, active: true, sort_order: 192, image_url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "ens-04", name: "Veggie", description: "Mix de verdes, zanahoria, queso, tomate y aceitunas negras.", category: "ensaladas", price: 13500, stock: 999, active: true, sort_order: 193, image_url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800", tags: ["Veggie"], subcategory: "" },

    // --- GUARNICIONES ---
    { id: "gua-01", name: "Papas Fritas", description: "", category: "guarniciones", price: 8000, stock: 999, active: true, sort_order: 200, image_url: "https://images.unsplash.com/photo-1629837093282-3cc52df1869e?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "gua-02", name: "Papas con Cheddar, Bacon y Panceta", description: "", category: "guarniciones", price: 16000, stock: 999, active: true, sort_order: 201, image_url: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },

    // --- ENTRE PANES (SANDWICHES) ---
    { id: "snd-01", name: "Milanesa", description: "Ternera o pollo, con lechuga y tomate.", category: "sandwiches", price: 21500, stock: 999, active: true, sort_order: 210, image_url: "https://images.unsplash.com/photo-1627926189912-1f7f2b1c4b12?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "snd-02", name: "Pollo Grillé", description: "Cebolla caramelizada, salsa de morrón y cheddar.", category: "sandwiches", price: 21500, stock: 999, active: true, sort_order: 211, image_url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "snd-03", name: "Veggie Burguer", description: "Garbanzos, relleno jamón y queso vegano, tomate, rucula.", category: "sandwiches", price: 16500, stock: 999, active: true, sort_order: 212, image_url: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&q=80&w=800", tags: ["Vegano"], subcategory: "" },

    // --- MENU INFANTIL ---
    { id: "kid-01", name: "Milanesa Infantil + Fritas/Puré", description: "", category: "infantil", price: 15500, stock: 999, active: true, sort_order: 220, image_url: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "kid-02", name: "Pechuguita Pollo Grillé + Fritas/Puré", description: "", category: "infantil", price: 15500, stock: 999, active: true, sort_order: 221, image_url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },

    // --- POSTRES ---
    { id: "pos-01", name: "Tiramisu", description: "", category: "postres", price: 9500, stock: 999, active: true, sort_order: 230, image_url: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "pos-02", name: "Chocotorta", description: "", category: "postres", price: 9500, stock: 999, active: true, sort_order: 231, image_url: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "pos-03", name: "Flan Casero", description: "", category: "postres", price: 5500, stock: 999, active: true, sort_order: 232, image_url: "https://images.unsplash.com/photo-1551024601-56455b245609?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "pos-04", name: "Almendrado", description: "", category: "postres", price: 8000, stock: 999, active: true, sort_order: 233, image_url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },

    // --- BEBIDAS ---
    { id: "beb-01", name: "Gaseosa 1.5 Lt", description: "", category: "bebidas", subcategory: "Sin Alcohol", price: 7000, stock: 999, active: true, sort_order: 240, image_url: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800", tags: [] },
    { id: "beb-02", name: "Agua Saborizada 1.5 Lt", description: "", category: "bebidas", subcategory: "Sin Alcohol", price: 7000, stock: 999, active: true, sort_order: 241, image_url: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800", tags: [] },
    { id: "beb-03", name: "Limonada (Jarra)", description: "Clásica, menta o jengibre/azúcar.", category: "bebidas", subcategory: "Sin Alcohol", price: 10000, stock: 999, active: true, sort_order: 242, image_url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800", tags: [] },

    { id: "cer-01", name: "Heineken/Schneider/Amstel (Lata)", description: "", category: "bebidas", subcategory: "Cervezas", price: 5000, stock: 999, active: true, sort_order: 250, image_url: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&q=80&w=800", tags: [] },
    { id: "cer-02", name: "Imperial Golden/Lager (Litro)", description: "", category: "bebidas", subcategory: "Cervezas", price: 8000, stock: 999, active: true, sort_order: 251, image_url: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&q=80&w=800", tags: [] },

    // --- VINOS Y ESPUMANTES ---
    { id: "vin-01", name: "Sidra 1888", description: "", category: "vinos", price: 17500, stock: 999, active: true, sort_order: 260, image_url: "https://images.unsplash.com/photo-1598155523122-38423bb4d6c1?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },
    { id: "vin-02", name: "Salentein Nature", description: "", category: "vinos", price: 28000, stock: 999, active: true, sort_order: 261, image_url: "https://images.unsplash.com/photo-1598155523122-38423bb4d6c1?auto=format&fit=crop&q=80&w=800", tags: [], subcategory: "" },

    // --- ADICIONALES ---
    { id: "adi-01", name: "Huevo Frito/Duro", description: "Adicional.", category: "adicionales", price: 2500, stock: 999, active: true, sort_order: 300, image_url: "", tags: [], subcategory: "" },
    { id: "adi-02", name: "Cheddar", description: "Adicional.", category: "adicionales", price: 2500, stock: 999, active: true, sort_order: 301, image_url: "", tags: [], subcategory: "" }
];
