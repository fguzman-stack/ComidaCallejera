import Head from 'next/head';
import dynamic from 'next/dynamic';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CardPuesto from '../components/CardPuesto';
import AdBanner from '../components/AdBanner';
import { Search, ChevronRight, ArrowDown } from 'lucide-react';

const Mapa = dynamic(() => import('../components/Mapa'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-stone-100 animate-pulse rounded-2xl flex items-center justify-center text-stone-400">Cargando Mapa...</div>
});

const puestos = [
  { id: 1, nombre: 'El Rey del Mote', descripcion: 'El mejor mote con huesillo de Santiago Centro, servido bien helado.', precio: '$1.500', calificacion: 4.8, ubicacion_corta: 'Santiago Centro', coordenadas: [-33.4489, -70.6693], emoji: '🥤' },
  { id: 2, nombre: 'Empanadas de la Tía', descripcion: 'Masa crujiente y pino jugoso, una receta familiar de 50 años.', precio: '$2.000', calificacion: 4.5, ubicacion_corta: 'Providencia', coordenadas: [-33.4350, -70.6100], emoji: '🥟' },
  { id: 3, nombre: 'Completos Urbanos', descripcion: 'El clásico completo italiano con palta reina recién molida.', precio: '$2.500', calificacion: 4.7, ubicacion_corta: 'Estación Central', coordenadas: [-33.4500, -70.6800], emoji: '🌭' },
  { id: 4, nombre: 'Sopaipillas del Metro', descripcion: 'Sopaipillas pasadas en chancaca, la mejor opción para el invierno.', precio: '$500', calificacion: 4.2, ubicacion_corta: 'Metro Baquedano', coordenadas: [-33.4370, -70.6340], emoji: '🍘' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafaf9] selection:bg-orange-100 selection:text-orange-900">
      <Head>
        <title>Ruta Callejera | Guía Gastronómica de Santiago</title>
        <meta name="description" content="Descubre el sabor auténtico de la calle." />
      </Head>

      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-40 pb-20 md:pt-48 md:pb-32 px-6">
          <div className="container mx-auto max-w-5xl text-center relative z-10">
            <span className="text-orange-600 font-bold tracking-widest text-xs md:text-sm uppercase mb-6 block animate-fade-in">
              Descubre el Sabor Real
            </span>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-stone-900 mb-8 leading-[0.9] tracking-tight">
              La guía definitiva de la <br />
              <span className="italic text-stone-600">comida callejera.</span>
            </h1>

            <p className="text-lg md:text-2xl text-stone-500 max-w-2xl mx-auto mb-12 font-light leading-relaxed text-balance">
              Explora los rincones más deliciosos de Santiago. Desde el completo perfecto hasta la sopaipilla más crujiente.
            </p>

            {/* Minimalist Search */}
            <div className="max-w-xl mx-auto bg-white p-2 rounded-full shadow-2xl shadow-stone-200/50 border border-stone-100 flex items-center transform hover:-translate-y-1 transition-all duration-300">
              <Search className="ml-4 text-stone-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar picadas (ej. completos, empanadas)..."
                className="w-full bg-transparent px-4 py-3 text-stone-800 placeholder-stone-400 focus:outline-none text-base"
              />
              <button className="bg-stone-900 hover:bg-orange-600 text-white w-12 h-12 rounded-full transition-colors flex items-center justify-center">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-stone-300">
            <ArrowDown size={24} />
          </div>
        </section>

        {/* CONTENT WRAPPER */}
        <div className="container mx-auto px-6 md:px-12 pb-24 space-y-32">

          {/* FEATURED SECTION */}
          <section>
            <div className="flex justify-between items-end mb-12">
              <div className="max-w-md">
                <h2 className="text-4xl font-serif text-stone-900 mb-4">Curaduría Semanal</h2>
                <p className="text-stone-500 text-lg">Los lugares que están dando de qué hablar en la capital.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {puestos.map(puesto => (
                <CardPuesto key={puesto.id} puesto={puesto} />
              ))}
            </div>
          </section>

          {/* AD SPACE */}
          <AdBanner />

          {/* MAP SECTION */}
          <section id="mapa" className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
              <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-4 block">
                Ubicación
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6 leading-tight">
                Encuentra tu próximo <span className="italic text-stone-500">antojo.</span>
              </h2>
              <p className="text-stone-500 mb-8 text-lg leading-relaxed">
                Navega por nuestro mapa interactivo y descubre joyas gastronómicas cerca de tu ubicación o aventúrate a nuevos barrios.
              </p>
              <button className="text-stone-900 border-b-2 border-stone-900 pb-1 font-bold hover:text-orange-600 hover:border-orange-600 transition-colors">
                Ver mapa completo
              </button>
            </div>

            <div className="lg:col-span-8 h-[500px] bg-white rounded-3xl shadow-2xl shadow-stone-200 border border-stone-100 overflow-hidden relative">
              <Mapa puestos={puestos} />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
