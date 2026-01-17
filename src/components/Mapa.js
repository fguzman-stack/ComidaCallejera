import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default markers in Leaflet with Next.js/Webpack
const iconPerson = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

export default function Mapa({ puestos }) {
    const center = [-33.4489, -70.6693]; // Santiago Centro

    return (
        <MapContainer center={center} zoom={13} scrollWheelZoom={false} className="h-full w-full rounded-2xl z-0 shadow-inner">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {puestos && puestos.map((puesto) => (
                <Marker key={puesto.id} position={puesto.coordenadas} icon={iconPerson}>
                    <Popup>
                        <div className="text-center">
                            <h3 className="font-bold text-orange-600">{puesto.nombre}</h3>
                            <p className="text-xs text-gray-600">{puesto.descripcion}</p>
                            <b className="text-sm block mt-1">{puesto.precio}</b>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
