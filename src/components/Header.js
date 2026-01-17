import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, MapPin } from 'lucide-react';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-stone-100 py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">

                {/* Logo Area */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-orange-600 text-white p-2 rounded-lg group-hover:bg-orange-700 transition-colors">
                        <MapPin size={22} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="font-serif text-xl md:text-2xl font-bold text-stone-900 tracking-tight group-hover:text-orange-600 transition-colors">
                            RutaCallejera
                        </span>
                        <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400">Santiago Guide</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-10 font-medium text-stone-600 text-sm tracking-wide">
                    <NavLink href="/" label="Inicio" />
                    <NavLink href="/#mapa" label="Mapa" />
                    <NavLink href="/blog" label="Editoriales" />
                    <NavLink href="/about" label="Nosotros" />
                    <button className="bg-stone-900 text-white px-5 py-2.5 rounded-full hover:bg-orange-600 transition-colors font-semibold text-xs uppercase tracking-wider">
                        Descargar App
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-stone-800 p-2" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-stone-100 shadow-xl py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2">
                    <MobileNavLink href="/" label="Inicio" onClick={() => setIsOpen(false)} />
                    <MobileNavLink href="/#mapa" label="Mapa" onClick={() => setIsOpen(false)} />
                    <MobileNavLink href="/blog" label="Editoriales" onClick={() => setIsOpen(false)} />
                    <MobileNavLink href="/about" label="Nosotros" onClick={() => setIsOpen(false)} />
                </div>
            )}
        </header>
    );
}

function NavLink({ href, label }) {
    return (
        <Link href={href} className="hover:text-orange-600 transition-colors relative group">
            {label}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 group-hover:w-full transition-all duration-300"></span>
        </Link>
    );
}

function MobileNavLink({ href, label, onClick }) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="text-lg font-serif font-medium text-stone-800 hover:text-orange-600 border-b border-stone-50 pb-2"
        >
            {label}
        </Link>
    );
}
