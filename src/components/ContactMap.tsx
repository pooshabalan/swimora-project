import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/contact';

export const ContactMap: React.FC = () => {
  const customMarkerIcon = useMemo(
    () =>
      L.divIcon({
        className: 'swimora-map-pin',
        html: `<div style="width:28px;height:28px;border-radius:9999px;background:#264A5C;border:3px solid #A3D1E8;box-shadow:0 4px 12px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;"><div style="width:8px;height:8px;border-radius:9999px;background:#CCE4DC;"></div></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14],
      }),
    []
  );

  return (
    <div className="space-y-2.5">
      <div className="relative h-[300px] sm:h-[340px] w-full overflow-hidden rounded-2xl border border-[#264A5C]/20 shadow-md bg-[#A3D1E8]/30">
        <MapContainer
          center={CONTACT_DETAILS.approxCoordinates}
          zoom={15}
          scrollWheelZoom={false}
          zoomControl={true}
          className="h-full w-full z-10"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker
            position={CONTACT_DETAILS.approxCoordinates}
            icon={customMarkerIcon}
          >
            <Popup>
              <div className="text-[#264A5C] text-xs leading-snug">
                <strong className="block font-extrabold mb-0.5">
                  {CONTACT_DETAILS.venueName}
                </strong>
                <span className="block">{CONTACT_DETAILS.addressLine1}</span>
                <span className="block mb-1">{CONTACT_DETAILS.addressLine2}</span>
                <span className="block text-[10px] text-[#264A5C]/75 mb-1.5">
                  Approximate Marina District pin
                </span>
                <a
                  href={CONTACT_DETAILS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#264A5C]"
                >
                  Open in OpenStreetMap
                </a>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* Fallback address & directions link */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#1e3b4a]">
        <span>
          Approximate Marina District location ({CONTACT_DETAILS.addressLine1},{' '}
          {CONTACT_DETAILS.addressLine2})
        </span>
        <a
          href={CONTACT_DETAILS.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-[#264A5C] hover:underline"
        >
          <span>View Directions</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
