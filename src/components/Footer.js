import Link from 'next/link';
import { MapPin, Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-400 py-16">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-stone-800 pb-12">
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6 text-white">
                            <MapPin className="text-orange-500" size={24} />
                            <span className="font-serif text-2xl font-bold tracking-tight">RutaCallejera</span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-6 max-w-xs">
                            Curando las mejores experiencias de comida callejera en Santiago. Una guía para el paladar exigente.
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon icon={<Instagram size={18} />} />
                            <SocialIcon icon={<Facebook size={18} />} />
                            <SocialIcon icon={<Twitter size={18} />} />
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Explorar</h4>
                        <ul className="space-y-3 text-sm">
                            <FooterLink label="Inicio" />
                            <FooterLink label="Mapa Interactivo" />
                            <FooterLink label="Guías Editoriales" />
                            <FooterLink label="Sobre Nosotros" />
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            <FooterLink label="Privacidad" />
                            <FooterLink label="Términos" />
                            <FooterLink label="Cookies" />
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Newsletter</h4>
                        <p className="text-sm mb-4 text-stone-500">Suscríbete para recibir nuevas picadas.</p>
                        <div className="flex bg-stone-800 p-1 rounded-lg border border-stone-700 focus-within:border-orange-500 transition-colors">
                            <input
                                type="email"
                                placeholder="tu@email.com"
                                className="bg-transparent px-3 py-2 text-white placeholder-stone-600 focus:outline-none w-full text-sm"
                            />
                            <button className="bg-orange-600 text-white p-2 rounded-md hover:bg-orange-500 transition-colors">
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-stone-600">
                    <p>&copy; 2026 Ruta Callejera. Made in Santiago.</p>
                    <p>Designed for Foodies.</p>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ icon }) {
    return (
        <a href="#" className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center hover:bg-white hover:text-stone-900 transition-all duration-300">
            {icon}
        </a>
    );
}

function FooterLink({ label }) {
    return (
        <li>
            <Link href="#" className="hover:text-white transition-colors">{label}</Link>
        </li>
    );
}
