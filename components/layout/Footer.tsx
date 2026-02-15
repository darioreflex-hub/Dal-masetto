import { Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-warm-white text-soft-black pt-16 pb-8 mt-12 border-t-2 border-italian-green">
            <div className="container mx-auto px-4 text-center">

                <h3 className="font-serif text-3xl tracking-[0.2em] mb-10 text-soft-black">DAL MASETTO</h3>

                <div className="grid md:grid-cols-3 gap-8 mb-12 font-sans text-sm font-light text-gray-600">
                    <div className="flex flex-col items-center gap-3">
                        <div className="p-3 border border-gray-200 rounded-full text-italian-green">
                            <MapPin size={22} strokeWidth={1.5} />
                        </div>
                        <p className="tracking-wide">Calle Falsa 123, Buenos Aires</p>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                        <div className="p-3 border border-gray-200 rounded-full text-italian-green">
                            <Phone size={22} strokeWidth={1.5} />
                        </div>
                        <p className="tracking-wide">+54 9 11 1234-5678</p>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                        <div className="p-3 border border-gray-200 rounded-full text-italian-green">
                            <Clock size={22} strokeWidth={1.5} />
                        </div>
                        <p className="tracking-wide">Mar a Dom: 19:00 - 00:00</p>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 text-[10px] text-gray-400 font-sans tracking-widest uppercase">
                    <p>© {new Date().getFullYear()} DAL MASETTO. Tutti i diritti riservati.</p>
                </div>
            </div>
        </footer>
    );
}
