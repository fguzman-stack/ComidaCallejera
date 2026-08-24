import { Star, MapPin, ArrowUpRight, Clock, Heart, Coffee, PieChart, Sandwich, Cookie, Flame, Cake } from 'lucide-react';

const iconMap = {
    Coffee,
    PieChart,
    Sandwich,
    Cookie,
    Flame,
    Cake
};

function getIcon(iconName) {
    const Icon = iconMap[iconName] || Sandwich;
    return <Icon size={80} className="text-orange-600" />;
}

export default function CardPuesto({ puesto }) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-orange-100/30 transition-all duration-500 group border border-stone-100 flex flex-col h-full transform hover:-translate-y-1">
            <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-orange-50 to-stone-100">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                        backgroundSize: '24px 24px'
                    }}></div>
                </div>

                {/* Icon */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    {getIcon(puesto.icono)}
                </div>

                {/* Tags */}
                <div className="absolute top-4 left-4 flex gap-2">
                    <div className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-stone-800 shadow-sm uppercase tracking-wide">
                        {puesto.precio}
                    </div>
                    {puesto.destacado && (
                        <div className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-sm uppercase tracking-wide flex items-center gap-1">
                            <Star size={10} className="fill-current" />
                            Destacado
                        </div>
                    )}
                </div>

                {/* Favorite button */}
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors">
                    <Heart size={18} className="group-hover:fill-current" />
                </button>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-serif font-bold text-stone-900 leading-tight group-hover:text-orange-600 transition-colors">
                        {puesto.nombre}
                    </h3>
                    <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2.5 py-1 rounded-lg text-xs font-bold">
                        <Star size={12} className="fill-current" />
                        {puesto.calificacion}
                    </div>
                </div>

                <p className="text-stone-500 text-sm mb-6 line-clamp-2 leading-relaxed flex-grow">
                    {puesto.descripcion}
                </p>

                <div className="space-y-3 pt-4 border-t border-stone-100 mt-auto">
                    <div className="flex items-center text-xs text-stone-400 font-medium uppercase tracking-wider">
                        <MapPin size={14} className="mr-2 text-orange-500" />
                        <span className="truncate">{puesto.ubicacion_corta}</span>
                    </div>
                    
                    <div className="flex items-center text-xs text-stone-400 font-medium uppercase tracking-wider">
                        <Clock size={14} className="mr-2 text-orange-500" />
                        <span>Abierto ahora</span>
                    </div>

                    <button className="w-full bg-stone-50 hover:bg-orange-600 text-stone-900 hover:text-white py-3 rounded-xl transition-colors font-semibold text-sm flex items-center justify-center gap-2 group-hover:shadow-lg">
                        Ver detalles
                        <ArrowUpRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
