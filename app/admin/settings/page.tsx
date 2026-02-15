import { getSettings } from "@/lib/dataService";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function SettingsPage() {
    const settings = await getSettings();

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Configuración</h1>
            <SettingsForm settings={settings} />
        </div>
    );
}
