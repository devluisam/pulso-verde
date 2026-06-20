const API_KEY = process.env.REACT_APP_FIRMS_API_KEY || '';
const BASE = 'https://firms.modaps.eosdis.nasa.gov/api/area/csv';
const BBOX = '-73.98,-18.04,-43.98,5.27';

export async function fetchQueimadas(dias = 1, sat = 'VIIRS_SNPP') {
  if (!API_KEY) throw new Error('Configure REACT_APP_FIRMS_API_KEY no arquivo .env');
  const srcs = { VIIRS_SNPP:'VIIRS_SNPP_NRT', VIIRS_NOAA:'VIIRS_NOAA20_NRT', MODIS:'MODIS_NRT' };
  const src = srcs[sat] || srcs.VIIRS_SNPP;
  const url = `${BASE}/${API_KEY}/${src}/${BBOX}/${dias}`;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok) throw new Error(`FIRMS erro ${res.status}`);
    const csv = await res.text();
    if (!csv.includes(',') || csv.startsWith('Invalid') || csv.startsWith('Error'))
      throw new Error(`FIRMS: ${csv.slice(0, 120)}`);
    return parseCSV(csv, sat);
  } catch(e) {
    clearTimeout(t);
    if (e.name === 'AbortError') throw new Error('FIRMS: timeout na conexão');
    throw e;
  }
}

function parseCSV(csv, satelite) {
  const linhas = csv.trim().split('\n');
  if (linhas.length < 2) return { type:'FeatureCollection', features:[] };
  const h = linhas[0].split(',').map(x => x.trim().toLowerCase());
  const c = n => h.indexOf(n);
  const features = [];
  for (let i = 1; i < linhas.length; i++) {
    const cols = linhas[i].split(',');
    const lat = parseFloat(cols[c('latitude')]);
    const lng = parseFloat(cols[c('longitude')]);
    if (isNaN(lat) || isNaN(lng)) continue;
    const frp  = parseFloat(cols[c('frp')]) || 0;
    const conf = (cols[c('confidence')] || 'n').trim().toLowerCase();
    const data = (cols[c('acq_date')] || '').trim();
    const hora = (cols[c('acq_time')] || '').trim().padStart(4,'0');
    const dn   = (cols[c('daynight')] || '').trim();
    features.push({
      type: 'Feature',
      geometry: { type:'Point', coordinates:[lng, lat] },
      properties: {
        frp,
        categoria: frp >= 100 ? 'alta' : frp >= 50 ? 'media' : 'baixa',
        confianca: conf === 'h' ? 'Alta' : conf === 'l' ? 'Baixa' : 'Nominal',
        data, hora: `${hora.slice(0,2)}:${hora.slice(2,4)}`,
        periodo: dn === 'D' ? 'Dia' : 'Noite', satelite,
      },
    });
  }
  return { type:'FeatureCollection', features };
}

export function calcularStatsQueimadas(g) {
  const fs = g?.features || [];
  if (!fs.length) return { total:0, frpMedio:0, frpMax:0, alta:0, media:0, baixa:0, porFaixa:[] };
  const frps = fs.map(f => f.properties.frp || 0);
  const total = fs.length;
  const soma  = frps.reduce((a,b) => a+b, 0);
  const porFaixa = [
    { faixa:'< 25',    min:0,   max:25   },
    { faixa:'25–50',   min:25,  max:50   },
    { faixa:'50–100',  min:50,  max:100  },
    { faixa:'100–200', min:100, max:200  },
    { faixa:'> 200',   min:200, max:Infinity },
  ].map(({ faixa, min, max }) => ({ faixa, total: frps.filter(v => v >= min && v < max).length }));
  return {
    total, frpMedio: Math.round(soma/total), frpMax: Math.round(Math.max(...frps)),
    alta:  frps.filter(v => v >= 100).length,
    media: frps.filter(v => v >= 50 && v < 100).length,
    baixa: frps.filter(v => v < 50).length, porFaixa,
  };
}
