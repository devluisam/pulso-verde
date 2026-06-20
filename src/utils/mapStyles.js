export function estiloPreservacao(feature) {
  const tipo = feature?.properties?.tipo || '';
  if (tipo.includes('Indígena'))     return { fillColor:'#a78bfa', fillOpacity:0.28, color:'#7c3aed', weight:1.5, dashArray:'5 4' };
  if (tipo.includes('Extrativista')) return { fillColor:'#2dd4bf', fillOpacity:0.28, color:'#0d9488', weight:1.5, dashArray:'5 4' };
  if (tipo.includes('Nacional'))     return { fillColor:'#22c55e', fillOpacity:0.30, color:'#16a34a', weight:1.5, dashArray:'5 4' };
  if (tipo.includes('APA'))          return { fillColor:'#38bdf8', fillOpacity:0.25, color:'#0284c7', weight:1.5, dashArray:'5 4' };
  return                                    { fillColor:'#4ade80', fillOpacity:0.28, color:'#15803d', weight:1.5, dashArray:'5 4' };
}

export function estiloRios(feature) {
  const t = feature?.properties?.tipo || '';
  return { color: t === 'Rio Principal' ? '#38bdf8' : '#7dd3fc', weight: t === 'Rio Principal' ? 2.5 : 1.5, opacity: 0.9 };
}

export function estiloDesmatamento(feature) {
  const ano = feature?.properties?.ano;
  if (!ano || ano < 2017) return { fillColor:'#fde68a', fillOpacity:0.45, color:'#b45309', weight:0.8 };
  if (ano < 2020)         return { fillColor:'#fbbf24', fillOpacity:0.50, color:'#d97706', weight:0.8 };
  if (ano < 2022)         return { fillColor:'#f97316', fillOpacity:0.52, color:'#ea580c', weight:1.0 };
  if (ano < 2024)         return { fillColor:'#ef4444', fillOpacity:0.55, color:'#dc2626', weight:1.0 };
  return                         { fillColor:'#b91c1c', fillOpacity:0.60, color:'#991b1b', weight:1.2 };
}

export function corQueimada(frp) {
  if (frp >= 300) return '#7c0000';
  if (frp >= 200) return '#b91c1c';
  if (frp >= 100) return '#ef4444';
  if (frp >= 50)  return '#f97316';
  return '#fbbf24';
}

const V = '#4caf50';
const L = (k, v) => v && v !== '—'
  ? `<div style="display:flex;justify-content:space-between;gap:14px;font-size:12px;padding:2px 0"><span style="color:${V}">${k}</span><span style="color:#e8f5e9;font-weight:600">${v}</span></div>`
  : '';
const HR = () => `<div style="border-top:1px solid rgba(34,197,94,0.15);margin:7px 0"></div>`;
const W  = h  => `<div style="font-family:-apple-system,sans-serif;min-width:200px;line-height:1.6">${h}</div>`;

export function popupPreservacao(feature, layer) {
  const p = feature.properties;
  const c = p.tipo?.includes('Indígena') ? '#a78bfa' : p.tipo?.includes('Extrativista') ? '#2dd4bf' : '#22c55e';
  layer.bindPopup(W(`
    <div style="font-size:13px;font-weight:700;color:${c};margin-bottom:2px">${p.nome}</div>
    <div style="font-size:11px;color:#81c784;margin-bottom:8px">${p.tipo}</div>
    ${HR()}
    ${L('Área', p.area_km2 ? `${p.area_km2.toLocaleString('pt-BR')} km²` : null)}
    ${L('Órgão', p.orgao)}
    ${L('Estado', p.estado)}
  `));
}

export function popupRio(feature, layer) {
  const p = feature.properties;
  layer.bindPopup(W(`
    <div style="font-size:13px;font-weight:700;color:#38bdf8;margin-bottom:2px">${p.nome}</div>
    <div style="font-size:11px;color:#81c784;margin-bottom:8px">${p.tipo}</div>
    ${HR()}
    ${L('Extensão', p.extensao_km ? `~${p.extensao_km.toLocaleString('pt-BR')} km` : null)}
  `));
}

export function popupDesmatamento(feature, layer) {
  const p = feature.properties;
  const c = p.ano >= 2023 ? '#ef4444' : '#f97316';
  layer.bindPopup(W(`
    <div style="font-size:13px;font-weight:700;color:${c};margin-bottom:2px">Alerta DETER / INPE</div>
    <div style="font-size:11px;color:#81c784;margin-bottom:8px">${p.classname || 'Desmatamento'}</div>
    ${HR()}
    ${L('Município', p.municipio !== '—' ? `${p.municipio} — ${p.estado}` : null)}
    ${L('Data', p.data)}
    ${L('Área', p.area_ha ? `${p.area_ha.toLocaleString('pt-BR')} ha` : null)}
    ${L('Bioma', p.bioma)}
  `));
}
