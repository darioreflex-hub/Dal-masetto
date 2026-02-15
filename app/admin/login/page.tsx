"use client";

import { login } from "@/lib/actions"; // We'll create this file
import { useState } from "react";
// Wait, I can't import server action directly in client component if it's not defined properly. 
// Standard NextJS 14 way is passing action to form.

export default function AdminLogin() {
    const [error, setError] = useState("");

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin Login</h1>
                <form action={login} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                        <input
                            type="password"
                            name="password"
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            placeholder="••••••"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gray-900 text-white font-bold py-2 rounded-lg hover:bg-gray-800"
                    >
                        Ingresar
                    </button>
                </form>
            </div>
        </div>
    );
}
