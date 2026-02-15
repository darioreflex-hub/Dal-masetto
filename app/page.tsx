import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MenuInterface } from "@/components/menu/MenuInterface";
import { getCategories, getProducts } from "@/lib/dataService";

export default async function Home() {
  const categories = await getCategories();
  const products = await getProducts();

  return (
    <div className="min-h-screen flex flex-col bg-warm-white font-sans">
      <Header />

      <main className="flex-1 pb-20 pt-8 md:pt-12">
        <MenuInterface categories={categories} products={products} />
      </main>

      <Footer />
    </div>
  );
}
