const WFS = 'https://terrabrasilis.dpi.inpe.br/geoserver/ows';

export async function fetchDesmatamento({ dataInicio='', dataFim='', limite=1000, proxyBase='' } = {}) {
  let cql = '';
  if (dataInicio && dataFim) cql = `&CQL_FILTER=view_date>='${dataInicio}'+AND+view_date<='${dataFim}'`;
  else if (dataInicio)       cql = `&CQL_FILTER=view_date>='${dataInicio}'`;

  const params = `?service=WFS&version=2.0.0&request=GetFeature&typeName=deter-amz:deter_amz&outputFormat=application/json&count=${limite}&srsName=EPSG:4326${cql}`;
  let url = `${WFS}${params}`;
  if (proxyBase) url = `${proxyBase}?url=${encodeURIComponent(`${WFS}${params}`)}`;

  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok) throw new Error(`TerraBrasilis ${res.status}`);
    const json = await res.json();
    return normalizar(json);
  } catch(e) {
    clearTimeout(t);
    if (e.name === 'AbortError') throw new Error('TerraBrasilis: timeout — use o proxy backend');
    throw e;
  }
}

function normalizar(g) {
  return {
    ...g,
    features: (g.features || []).map(f => {
      const p = f.properties || {};
      const areaKm = parseFloat(p.areamunkm || p.areauckm || p.area_km || 0);
      const ds = p.view_date || p.date || '';
      return {
        ...f,
        properties: {
          id: p.gid || p.objectid || null,
          classname: p.classname || p.class_name || 'Desmatamento',
          area_ha: Math.round(areaKm * 100),
          municipio: p.municipali || p.municipio || '—',
          estado: p.uf || p.estado || '—',
          data: ds,
          ano: ds ? parseInt(ds.slice(0,4), 10) : null,
          mes: ds ? parseInt(ds.slice(5,7), 10) : null,
          bioma: p.biome || 'Amazônia',
        },
      };
    }),
  };
}

export function calcularStatsDesmatamento(g) {
  const fs = g?.features || [];
  if (!fs.length) return { totalHa:0, totalAlertas:0, porAno:[], porMes:[], porClasse:[] };
  const totalHa = fs.reduce((a,f) => a + (f.properties.area_ha||0), 0);
  const MESES = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  const mA={}, mM={}, mC={};
  fs.forEach(f => {
    const { ano, mes, classname, area_ha } = f.properties;
    if (ano) mA[ano] = (mA[ano]||0) + (area_ha||0);
    if (mes >= 1 && mes <= 12) mM[mes] = (mM[mes]||0) + (area_ha||0);
    const cls = classname || 'Outros';
    mC[cls] = (mC[cls]||0) + (area_ha||0);
  });
  return {
    totalHa: Math.round(totalHa), totalAlertas: fs.length,
    porAno: Object.entries(mA).sort(([a],[b]) => +a-+b).map(([ano,ha]) => ({ ano:+ano, ha:Math.round(ha) })),
    porMes: MESES.map((nome,i) => ({ mes:i+1, nomeMes:nome, ha:Math.round(mM[i+1]||0) })),
    porClasse: Object.entries(mC).sort(([,a],[,b]) => b-a).map(([classe,ha]) => ({ classe, ha:Math.round(ha) })),
  };
}
