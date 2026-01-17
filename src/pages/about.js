import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { DollarSign, Globe, TrendingUp, ChefHat } from 'lucide-react';

export default function About() {
    return (
        <div className="min-h-screen bg-[#fafaf9] selection:bg-orange-100 selection:text-orange-900 font-sans">
            <Head><title>Sobre Nosotros | Ruta Callejera</title></Head>
            <Header />

            <main className="container mx-auto px-6 md:px-12 py-32 md:py-40">

                {/* Intro Section */}
                <div className="flex flex-col md:flex-row gap-16 mb-32 items-center">
                    <div className="md:w-1/2">
                        <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-6 block">
                            Nuestra Misión
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif text-stone-900 mb-8 leading-tight">
                            Redefiniendo la <br />
                            <span className="italic text-stone-500">comida al paso.</span>
                        </h1>
                    </div>
                    <div className="md:w-1/2">
                        <p className="text-xl text-stone-600 leading-relaxed mb-8">
                            <b>Ruta Callejera</b> no es solo un mapa, es una curaduría gastronómica diseñada para el auge turístico de Chile en 2026.
                            Conectamos a viajeros exigentes con la autenticidad de la cocina local.
                        </p>
                        <div className="flex gap-4">
                            <Tag label="Para Turistas" />
                            <Tag label="Para Foodies" />
                            <Tag label="Para Inversionistas" />
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-12 border-t border-stone-200 pt-16">
                    <FeatureCard
                        icon={<Globe size={32} />}
                        title="Alcance Orgánico"
                        desc='Optimizado para SEO local. Dominamos búsquedas clave como "mejor completo santiago" para captar tráfico de alto valor.'
                    />
                    <FeatureCard
                        icon={<DollarSign size={32} />}
                        title="Modelo de Negocio"
                        desc='Infraestructura preparada para monetización vía AdSense, patrocinios premium y alianzas turísticas.'
                    />
                    <FeatureCard
                        icon={<TrendingUp size={32} />}
                        title="Escalabilidad"
                        desc='Arquitectura modular lista para expandirse a nuevas regiones gastronómicas como Valparaíso o el sur de Chile.'
                    />
                </div>
            </main>
            <Footer />
        </div>
    );
}

function Tag({ label }) {
    return (
        <span className="bg-white border border-stone-200 px-4 py-2 rounded-full font-medium text-stone-600 text-sm shadow-sm">
            {label}
        </span>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="group">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-stone-100 text-stone-900 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500">
                {icon}
            </div>
            <h3 className="font-serif font-bold text-2xl text-stone-900 mb-4">{title}</h3>
            <p className="text-stone-500 leading-relaxed">{desc}</p>
        </div>
    );
}
