'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import { villages, submissions, heatmapPoints } from '@/lib/data';
import { CATEGORY_LABELS, type IssueCategory } from '@/lib/types';
import CategoryTag from '@/components/ui/CategoryTag';
import PriorityBadge from '@/components/ui/PriorityBadge';
import { getCategoryColor } from '@/lib/utils';

function HeatmapLayer({ points }: { points: [number, number, number][] }) {
  const map = useMap();

  useEffect(() => {
    if (typeof L.heatLayer === 'function') {
      const heat = L.heatLayer(points, {
        radius: 25,
        blur: 15,
        maxZoom: 17,
        gradient: { 0.2: '#1e40af', 0.4: '#3b82f6', 0.6: '#f59e0b', 0.8: '#f97316', 1.0: '#ef4444' },
      }).addTo(map);
      return () => { map.removeLayer(heat); };
    }
  }, [map, points]);

  return null;
}

function VillageMarkers({ onSelectVillage }: { onSelectVillage: (villageId: string) => void }) {
  return (
    <>
      {villages.map((village) => {
        const villageSubmissions = submissions.filter(s => s.village.id === village.id);
        const count = villageSubmissions.length;
        const radius = Math.max(8, Math.min(count / 2, 20));

        return (
          <CircleMarker
            key={village.id}
            center={[village.location.lat, village.location.lng]}
            radius={radius}
            pathOptions={{
              fillColor: count > 20 ? '#ef4444' : count > 10 ? '#f59e0b' : '#3b82f6',
              fillOpacity: 0.7,
              color: '#fff',
              weight: 2,
            }}
            eventHandlers={{ click: () => onSelectVillage(village.id) }}
          >
            <Popup>
              <div style={{ minWidth: 180 }}>
                <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: '#0f1729' }}>{village.name}</p>
                <p style={{ fontSize: 12, color: '#5a6a82', marginBottom: 8 }}>{village.block} Block • Pop: {village.population.toLocaleString()}</p>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#0f1729' }}>{count} Submissions</p>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </>
  );
}

export default function MapViewComponent({
  showHeatmap,
  selectedCategory,
  onSelectVillage,
}: {
  showHeatmap: boolean;
  selectedCategory: IssueCategory | 'all';
  onSelectVillage: (villageId: string) => void;
}) {
  const filteredPoints = selectedCategory === 'all'
    ? heatmapPoints
    : heatmapPoints.filter((_, i) => {
        const relatedSubs = submissions.filter(s => s.category === selectedCategory);
        return relatedSubs.length > 0;
      });

  return (
    <MapContainer
      center={[11.0168, 76.9558]}
      zoom={10}
      style={{ height: '100%', width: '100%', borderRadius: '10px' }}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {showHeatmap && <HeatmapLayer points={filteredPoints} />}
      <VillageMarkers onSelectVillage={onSelectVillage} />
    </MapContainer>
  );
}
