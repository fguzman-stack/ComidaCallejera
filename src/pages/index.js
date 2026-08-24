import Head from 'next/head';
import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CardPuesto from '../components/CardPuesto';
import AdBanner from '../components/AdBanner';
import { Search, ChevronRight, ArrowDown, Filter, Sparkles, Clock, TrendingUp, Award, X, UtensilsCrossed, Sandwich, PieChart, Cookie, Flame, Coffee, Cake, Search as SearchIcon } from 'lucide-react';

const Mapa = dynamic(() => import('../components/Mapa'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-stone-100 animate-pulse rounded-2xl flex items-center justify-center text-stone-400">Cargando Mapa...</div>
});

const categoriaIconMap = {
    UtensilsCrossed,
    Sandwich,
    PieChart,
    Cookie,
    Flame,
    Coffee,
    Cake
};

function getCategoriaIcon(iconName) {
    const Icon = categoriaIconMap[iconName] || UtensilsCrossed;
    return <Icon size={18} />;
}

const puestos = [
  { id: 1, nombre: 'El Rey del Mote', descripcion: 'El mejor mote con huesillo de Santiago Centro, servido bien helado.', precio: '$1.500', calificacion: 4.8, ubicacion_corta: 'Santiago Centro', coordenadas: [-33.4489, -70.6693], icono: 'Coffee', categoria: 'bebidas', destacado: true },
  { id: 2, nombre: 'Empanadas de la Tía', descripcion: 'Masa crujiente y pino jugoso, una receta familiar de 50 años.', precio: '$2.000', calificacion: 4.5, ubicacion_corta: 'Providencia', coordenadas: [-33.4350, -70.6100], icono: 'PieChart', categoria: 'empanadas', destacado: true },
  { id: 3, nombre: 'Completos Urbanos', descripcion: 'El clásico completo italiano con palta reina recién molida.', precio: '$2.500', calificacion: 4.7, ubicacion_corta: 'Estación Central', coordenadas: [-33.4500, -70.6800], icono: 'Sandwich', categoria: 'completos', destacado: false },
  { id: 4, nombre: 'Sopaipillas del Metro', descripcion: 'Sopaipillas pasadas en chancaca, la mejor opción para el invierno.', precio: '$500', calificacion: 4.2, ubicacion_corta: 'Metro Baquedano', coordenadas: [-33.4370, -70.6340], icono: 'Cookie', categoria: 'sopaipillas', destacado: false },
  { id: 5, nombre: 'Choripán La Vega', descripcion: 'Choripán al carbón con pebre fresco, tradición de La Vega Central.', precio: '$3.000', calificacion: 4.9, ubicacion_corta: 'La Vega', coordenadas: [-33.4400, -70.6700], icono: 'Flame', categoria: 'choripanes', destacado: true },
  { id: 6, nombre: 'Tortas de Curicó', descripcion: 'Tortas chilenas tradicionales con merengue suizo.', precio: '$2.800', calificacion: 4.6, ubicacion_corta: 'Ñuñoa', coordenadas: [-33.4500, -70.6000], icono: 'Cake', categoria: 'postres', destacado: false },
];

const categorias = [
  { id: 'todos', nombre: 'Todos', icono: 'UtensilsCrossed' },
  { id: 'completos', nombre: 'Completos', icono: 'Sandwich' },
  { id: 'empanadas', nombre: 'Empanadas', icono: 'PieChart' },
  { id: 'sopaipillas', nombre: 'Sopaipillas', icono: 'Cookie' },
  { id: 'choripanes', nombre: 'Choripanes', icono: 'Flame' },
  { id: 'bebidas', nombre: 'Bebidas', icono: 'Coffee' },
  { id: 'postres', nombre: 'Postres', icono: 'Cake' },
];

export default function Home() {
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todos');

  const puestosFiltrados = useMemo(() => {
    return puestos.filter(puesto => {
      const coincideBusqueda = puesto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                               puesto.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
                               puesto.categoria.toLowerCase().includes(busqueda.toLowerCase());
      const coincideCategoria = categoriaSeleccionada === 'todos' || puesto.categoria === categoriaSeleccionada;
      return coincideBusqueda && coincideCategoria;
    });
  }, [busqueda, categoriaSeleccionada]);

  return (
    <div className="min-h-screen bg-[#fafaf9] selection:bg-orange-100 selection:text-orange-900">
      <Head>
        <title>Ruta Callejera | Guía Gastronómica de Santiago</title>
        <meta name="description" content="Descubre el sabor auténtico de la calle." />
      </Head>

      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-stone-200/30 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto max-w-6xl text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-2 mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span className="text-orange-700 font-semibold text-sm">Nueva actualización: +50 picadas añadidas</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-stone-900 mb-6 leading-[0.95] tracking-tight">
              Descubre el sabor <br />
              <span className="italic text-orange-600">auténtico</span> de Chile
            </h1>

            <p className="text-lg md:text-2xl text-stone-500 max-w-3xl mx-auto mb-10 font-light leading-relaxed text-balance">
              La guía definitiva de comida callejera en Santiago. Desde completos italianos hasta sopaipillas con chancaca.
            </p>

            {/* Enhanced Search */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-white p-2 rounded-2xl shadow-2xl shadow-stone-200/60 border border-stone-100 flex items-center transform hover:shadow-3xl transition-all duration-300">
                <Search className="ml-4 text-stone-400 w-5 h-5 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Buscar picadas, categorías o ubicaciones..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full bg-transparent px-4 py-4 text-stone-800 placeholder-stone-400 focus:outline-none text-base"
                />
                <button className="bg-stone-900 hover:bg-orange-600 text-white px-6 py-4 rounded-xl transition-colors font-semibold text-sm flex items-center gap-2 flex-shrink-0">
                  Buscar
                  <ChevronRight size={18} />
                </button>
              </div>
              
              {/* Quick filters */}
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {['Completos', 'Empanadas', 'Sopaipillas', 'Centro', 'Providencia'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setBusqueda(filter)}
                    className="px-3 py-1.5 bg-stone-100 hover:bg-orange-100 text-stone-600 hover:text-orange-700 rounded-full text-sm font-medium transition-colors"
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-8 md:gap-16 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-serif font-bold text-stone-900">150+</div>
                <div className="text-sm text-stone-500 font-medium">Picadas</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif font-bold text-stone-900">4.8</div>
                <div className="text-sm text-stone-500 font-medium">Calificación promedio</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif font-bold text-stone-900">12</div>
                <div className="text-sm text-stone-500 font-medium">Comunas</div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-stone-300">
            <ArrowDown size={24} />
          </div>
        </section>

        {/* CONTENT WRAPPER */}
        <div className="container mx-auto px-6 md:px-12 pb-24 space-y-24">

          {/* CATEGORIES SECTION */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Explora por Categoría</h2>
              <p className="text-stone-500 text-lg">Encuentra exactamente lo que estás buscando</p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {categorias.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategoriaSeleccionada(cat.id)}
                  className={`px-5 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                    categoriaSeleccionada === cat.id
                      ? 'bg-stone-900 text-white shadow-lg scale-105'
                      : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {getCategoriaIcon(cat.icono)}
                  {cat.nombre}
                </button>
              ))}
            </div>
          </section>

          {/* FEATURED SECTION */}
          <section>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-6 h-6 text-orange-600" />
                  <span className="text-orange-600 font-bold tracking-widest text-xs uppercase">
                    {categoriaSeleccionada === 'todos' ? 'Curaduría Semanal' : categorias.find(c => c.id === categoriaSeleccionada)?.nombre}
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">
                  {puestosFiltrados.length > 0 ? `${puestosFiltrados.length} Picadas` : 'No hay resultados'}
                </h2>
                <p className="text-stone-500 text-lg">
                  {busqueda ? `Resultados para "${busqueda}"` : 'Los lugares que están dando de qué hablar en la capital.'}
                </p>
              </div>
              
              {busqueda && (
                <button
                  onClick={() => { setBusqueda(''); setCategoriaSeleccionada('todos'); }}
                  className="text-orange-600 hover:text-orange-700 font-semibold text-sm flex items-center gap-2"
                >
                  Limpiar filtros
                  <X size={16} />
                </button>
              )}
            </div>

            {puestosFiltrados.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {puestosFiltrados.map(puesto => (
                  <CardPuesto key={puesto.id} puesto={puesto} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-stone-50 rounded-3xl border border-stone-100">
                <div className="mb-4 flex justify-center">
                  <SearchIcon size={64} className="text-stone-300" />
                </div>
                <h3 className="text-2xl font-serif text-stone-900 mb-2">No encontramos resultados</h3>
                <p className="text-stone-500 mb-6">Intenta con otros términos o explora todas las categorías</p>
                <button
                  onClick={() => { setBusqueda(''); setCategoriaSeleccionada('todos'); }}
                  className="bg-stone-900 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition-colors font-semibold"
                >
                  Ver todas las picadas
                </button>
              </div>
            )}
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
