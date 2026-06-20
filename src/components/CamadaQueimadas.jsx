import React from 'react';
import { CircleMarker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import { corQueimada } from '../utils/mapStyles';

function criarIcone(cluster) {
  const n = cluster.getChildCount();
  let bg, size;
  if      (n >= 500) { bg = '#7c0000'; size = 54; }
  else if (n >= 200) { bg = '#b91c1c'; size = 48; }
  else if (n >= 100) { bg = '#ef4444'; size = 42; }
  else if (n >= 50)  { bg = '#f97316'; size = 38; }
  else if (n >= 20)  { bg = '#fb923c'; size = 34; }
  else               { bg = '#fbbf24'; size = 30; }
  const ring = size + 12;
  // eslint-disable-next-line
  const { divIcon } = require('leaflet');
  return divIcon({
    html: `<div style="position:relative;width:${ring}px;height:${ring}px;display:flex;align-items:center;justify-content:center">
      <div style="position:absolute;width:${ring}px;height:${ring}px;border-radius:50%;background:${bg}55;animation:pulse-ring 2s ease-out infinite"></div>
      <div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${size > 38 ? 13 : 11}px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,0.6);box-shadow:0 2px 10px rgba(0,0,0,0.4);position:relative;z-index:1">
        ${n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n}
      </div>
    </div>`,
    className: 'cq-cluster',
    iconSize: [ring, ring],
    iconAnchor: [ring / 2, ring / 2],
  });
}

export default function CamadaQueimadas({ features, ativo }) {
  if (!ativo || !features?.length) return null;
  return (
    <MarkerClusterGroup
      chunkedLoading
      maxClusterRadius={60}
      spiderfyOnMaxZoom
      showCoverageOnHover={false}
      zoomToBoundsOnClick
      animate
      animateAddingMarkers={false}
      removeOutsideVisibleBounds
      iconCreateFunction={criarIcone}
    >
      {features.map((f, i) => {
        const [lng, lat] = f.geometry.coordinates;
        const frp = f.properties.frp || 0;
        const cor = corQueimada(frp);
        return (
          <CircleMarker
            key={`q-${i}`}
            center={[lat, lng]}
            radius={Math.min(4 + frp / 25, 14)}
            pathOptions={{ fillColor: cor, fillOpacity: 0.9, color: 'rgba(0,0,0,0.3)', weight: 0.5 }}
          >
            <Popup>
              <div style={{ fontFamily: '-apple-system,sans-serif', minWidth: 190, lineHeight: 1.6 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: cor, marginBottom: 2 }}>🔥 Foco de queimada</div>
                <div style={{ fontSize: 11, color: '#81c784', marginBottom: 8 }}>Intensidade {f.properties.categoria}</div>
                <div style={{ borderTop: '1px solid rgba(34,197,94,0.15)', marginBottom: 7 }} />
                {[
                  ['Data',      f.properties.data],
                  ['Hora',      f.properties.hora ? `${f.properties.hora} (${f.properties.periodo})` : null],
                  ['Satélite',  f.properties.satelite],
                  ['FRP',       `${frp} MW`],
                  ['Confiança', f.properties.confianca],
                ].filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} style={{ display:'flex', justifyContent:'space-between', gap:14, fontSize:12, padding:'2px 0' }}>
                    <span style={{ color:'#4caf50' }}>{k}</span>
                    <span style={{ color:'#e8f5e9', fontWeight:600 }}>{v}</span>
                  </div>
                ))}
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MarkerClusterGroup>
  );
}
