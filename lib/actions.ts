"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSettings } from "@/lib/dataService";
import { Settings } from "@/types";

export async function login(formData: FormData) {
    const password = formData.get("password");

    // Hardcoded for demo - in prod use ENV
    if (password === "admin123") {
        (await cookies()).set("admin_session", "true", { httpOnly: true, secure: process.env.NODE_ENV === "production" });
        redirect("/admin");
    } else {
        // Return error for client handling - note: server actions usually need useFormState to handle return values nicely
        // or we just redirect back with error param
        redirect("/admin/login?error=InvalidPassword");
    }
}

export async function logout() {
    (await cookies()).delete("admin_session");
    redirect("/admin/login");
}

export async function getSettingsAction(): Promise<Settings> {
    return await getSettings();
}
