import { Star, MapPin, ArrowUpRight } from 'lucide-react';

export default function CardPuesto({ puesto }) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-300 group border border-stone-100 flex flex-col h-full">
            <div className="relative h-64 w-full overflow-hidden bg-stone-100">
                {/* Image Placeholder - Using a pattern or solid color if no image */}
                <div className="absolute inset-0 flex items-center justify-center text-8xl group-hover:scale-105 transition-transform duration-700 bg-orange-50">
                    <span className="drop-shadow-sm filter grayscale-[0.2] group-hover:grayscale-0 transition-all">{puesto.emoji || "🌭"}</span>
                </div>

                {/* Tags */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-stone-800 shadow-sm uppercase tracking-wide">
                    {puesto.precio}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-serif font-bold text-stone-900 leading-tight group-hover:text-orange-600 transition-colors">
                        {puesto.nombre}
                    </h3>
                    <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-md text-xs font-bold">
                        <Star size={12} className="fill-current" />
                        {puesto.calificacion}
                    </div>
                </div>

                <p className="text-stone-500 text-sm mb-6 line-clamp-2 leading-relaxed flex-grow">
                    {puesto.descripcion}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto">
                    <div className="flex items-center text-xs text-stone-400 font-medium uppercase tracking-wider">
                        <MapPin size={14} className="mr-1.5 text-orange-500" />
                        <span className="truncate">{puesto.ubicacion_corta}</span>
                    </div>
                    <button className="bg-stone-50 p-2 rounded-full text-stone-900 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <ArrowUpRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
