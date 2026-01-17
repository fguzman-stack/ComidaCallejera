import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, ArrowUpRight } from 'lucide-react';

export default function Blog() {
    const posts = [
        { title: "El arte del Mote con Huesillo perfecto", excerpt: "El secreto no está solo en el huesillo, sino en el tiempo de reposo del jugo. Una receta ancestral.", date: "15 Ene 2026", cat: "Recetas" },
        { title: "Ruta del Completo: Edición Providencia", excerpt: "Probamos más de 20 fuentes de soda para encontrar el equilibrio perfecto entre palta y mayo.", date: "10 Ene 2026", cat: "Rutas" },
        { title: "Sopaipillas: ¿Pasadas o secas?", excerpt: "Un debate culinario que divide a la nación. Exploramos los orígenes de esta masa frita.", date: "05 Ene 2026", cat: "Cultura" },
    ];

    return (
        <div className="min-h-screen bg-[#fafaf9] selection:bg-orange-100 selection:text-orange-900 font-sans">
            <Head><title>Editoriales | Ruta Callejera</title></Head>
            <Header />

            <main className="container mx-auto px-6 md:px-12 py-32 md:py-40 max-w-6xl">
                <div className="text-center mb-24 max-w-2xl mx-auto">
                    <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-6 block">
                        Editorial
                    </span>
                    <h1 className="text-5xl md:text-6xl font-serif text-stone-900 mb-6">
                        Historias del Paladar
                    </h1>
                    <p className="text-xl text-stone-500 font-light text-balance">
                        Crónicas, recetas y secretos de la gastronomía urbana de Santiago.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {posts.map((post, i) => (
                        <article key={i} className="group cursor-pointer">
                            <div className="h-64 bg-stone-200 rounded-2xl mb-8 relative overflow-hidden">
                                {/* Placeholder Image Effect */}
                                <div className="absolute inset-0 bg-stone-300 group-hover:scale-105 transition-transform duration-700"></div>
                                <div className="absolute top-6 left-6 bg-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-stone-900">
                                    {post.cat}
                                </div>
                            </div>

                            <div className="flex items-center text-stone-400 text-xs mb-4 font-medium uppercase tracking-wide">
                                <Calendar size={14} className="mr-2" />
                                {post.date}
                            </div>

                            <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4 leading-tight group-hover:text-orange-600 transition-colors">
                                {post.title}
                            </h2>

                            <p className="text-stone-500 mb-6 leading-relaxed line-clamp-3">
                                {post.excerpt}
                            </p>

                            <div className="flex items-center text-stone-900 font-bold text-sm group-hover:text-orange-600 transition-colors">
                                Leer Artículo <ArrowUpRight size={18} className="ml-2" />
                            </div>
                        </article>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}
