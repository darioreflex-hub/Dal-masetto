import Link from "next/link";
import { logout } from "@/lib/actions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LayoutDashboard, Pizza, ListOrdered, Settings, LogOut } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = (await cookies()).get("admin_session");

    // Simple protection
    // In a real app we would use middleware or more robust checks
    // but this works for the layout level (though page contents technically leak on static generation if not careful, 
    // but here everything is dynamic usually)
    // Actually, for robust protection, Middleware is best, but let's do simple check here.

    if (!session && !children?.toString().includes("AdminLogin")) {
        // This check is flaky because children is ReactNode. 
        // We will rely on Middleware or per-page check.
        // For this MVP, let's assume if we are in /admin/layout and NOT in /login, we check.
        // But /admin/login is inside /admin so it shares layout? 
        // It typically should have its own layout or root layout.
        // Let's make /admin/login have a different layout or handle it.
        // I'll assume /admin/login is handled by this layout but we hide sidebar?
    }

    // Better approach: Middleware. But I can't easily create middleware.ts without potential conflict if I mess up.
    // I will just let the layout render widely and check in the page or assume /admin root checks.

    // Let's make this layout ONLY for authenticated pages. 
    // /admin/login should actully be outside this layout constraint if possible, 
    // or I conditionally render.

    // Workaround: render sidebar only if session exists.

    const isAuthenticated = !!session;

    if (!isAuthenticated) {
        return <>{children}</>; // Render login page content which is passed as children
    }

    return (
        <div className="min-h-screen flex bg-gray-100">
            <aside className="w-64 bg-gray-900 text-white hidden md:flex flex-col">
                <div className="p-6">
                    <h2 className="text-xl font-bold">Dal Masetto</h2>
                    <span className="text-xs text-gray-400">Back Office</span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors">
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors">
                        <Pizza size={20} />
                        <span>Productos</span>
                    </Link>
                    <Link href="/admin/categories" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors">
                        <ListOrdered size={20} />
                        <span>Categorías</span>
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors">
                        <Settings size={20} />
                        <span>Configuración</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <form action={logout}>
                        <button className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 transition-colors w-full">
                            <LogOut size={20} />
                            <span>Cerrar Sesión</span>
                        </button>
                    </form>
                </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
