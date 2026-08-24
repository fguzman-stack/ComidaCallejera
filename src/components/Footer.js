import Link from 'next/link';
import { MapPin, Instagram, Facebook, Twitter, ArrowRight, Mail, Phone, Utensils, Flame } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-400 py-16">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-stone-800 pb-12">
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6 text-white">
                            <div className="bg-orange-600 text-white p-2 rounded-lg">
                                <MapPin size={20} />
                            </div>
                            <span className="font-serif text-2xl font-bold tracking-tight">RutaCallejera</span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-6 max-w-xs">
                            La guía definitiva de comida callejera en Santiago. Curando las mejores experiencias gastronómicas desde 2024.
                        </p>
                        <div className="flex gap-3">
                            <SocialIcon icon={<Instagram size={18} />} />
                            <SocialIcon icon={<Facebook size={18} />} />
                            <SocialIcon icon={<Twitter size={18} />} />
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6 flex items-center gap-2">
                            <Utensils size={18} className="text-orange-500" />
                            Explorar
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <FooterLink label="Inicio" href="/" />
                            <FooterLink label="Mapa Interactivo" href="/#mapa" />
                            <FooterLink label="Guías Editoriales" href="/blog" />
                            <FooterLink label="Sobre Nosotros" href="/about" />
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Categorías</h4>
                        <ul className="space-y-3 text-sm">
                            <FooterLink label="Completos" />
                            <FooterLink label="Empanadas" />
                            <FooterLink label="Sopaipillas" />
                            <FooterLink label="Choripanes" />
                            <FooterLink label="Postres" />
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Newsletter</h4>
                        <p className="text-sm mb-4 text-stone-500">Recibe las mejores picadas cada semana.</p>
                        <div className="flex bg-stone-800 p-1.5 rounded-xl border border-stone-700 focus-within:border-orange-500 transition-colors">
                            <input
                                type="email"
                                placeholder="tu@email.com"
                                className="bg-transparent px-3 py-2 text-white placeholder-stone-600 focus:outline-none w-full text-sm"
                            />
                            <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-500 transition-colors font-semibold text-sm">
                                Suscribir
                            </button>
                        </div>
                        
                        <div className="mt-6 space-y-3 text-sm">
                            <div className="flex items-center gap-2 text-stone-500">
                                <Mail size={14} className="text-orange-500" />
                                <span>hola@rutacallejera.cl</span>
                            </div>
                            <div className="flex items-center gap-2 text-stone-500">
                                <Phone size={14} className="text-orange-500" />
                                <span>+56 9 1234 5678</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-stone-600 gap-4">
                    <p>&copy; 2026 Ruta Callejera. Hecho con <Flame size={12} className="inline text-orange-500" /> en Santiago, Chile.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Privacidad</Link>
                        <Link href="#" className="hover:text-white transition-colors">Términos</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ icon }) {
    return (
        <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all duration-300">
            {icon}
        </a>
    );
}

function FooterLink({ label, href }) {
    return (
        <li>
            <Link href={href || "#"} className="hover:text-orange-400 transition-colors flex items-center gap-2 group">
                {label}
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
            </Link>
        </li>
    );
}
