import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useMap } from 'react-leaflet';

// Bounds da Amazônia Legal
const BOUNDS = { west:-80, south:-20, east:-43, north:6, viewbox:'-80.0,6.0,-43.0,-20.0' };

function dentroAmazonia(lat, lon) {
  return lat >= BOUNDS.south && lat <= BOUNDS.north && lon >= BOUNDS.west && lon <= BOUNDS.east;
}

// Controlador de zoom — precisa estar dentro do MapContainer
export function ControladorZoom({ alvo }) {
  const mapa = useMap();
  useEffect(() => {
    if (!alvo) return;
    mapa.flyTo([alvo.lat, alvo.lon], alvo.zoom, { animate: true, duration: 1.4 });
  }, [alvo, mapa]);
  return null;
}

async function buscarMunicipio(texto) {
  if (!texto || texto.trim().length < 3) return [];
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(texto + ', Brasil')}&format=json&limit=10&countrycodes=br&viewbox=${BOUNDS.viewbox}&bounded=1&addressdetails=1&accept-language=pt-BR`;
  const res = await fetch(url, { headers: { 'Accept-Language':'pt-BR', 'User-Agent':'PulsoVerde/1.0' } });
  if (!res.ok) return [];
  const dados = await res.json();
  return dados
    .filter(d => {
      const lat = parseFloat(d.lat), lon = parseFloat(d.lon);
      return dentroAmazonia(lat, lon) && (
        ['administrative','city','town','village','municipality','county'].includes(d.type) ||
        ['city','town','village','administrative','place'].includes(d.class)
      );
    })
    .slice(0, 6)
    .map(d => ({
      id: d.place_id,
      nome: d.display_name.split(',').slice(0, 3).join(','),
      lat: parseFloat(d.lat),
      lon: parseFloat(d.lon),
      tipo: d.type,
      zoom: d.type === 'administrative' ? 9 : ['city','town'].includes(d.type) ? 11 : 12,
    }));
}

export default function BuscaMunicipio({ onAlvo }) {
  const [texto,     setTexto]     = useState('');
  const [sugestoes, setSugestoes] = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [aberto,    setAberto]    = useState(false);
  const timerRef = useRef(null);
  const inputRef = useRef(null);
  const wrapRef  = useRef(null);

  useEffect(() => {
    if (texto.trim().length < 3) { setSugestoes([]); setAberto(false); return; }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      setLoading(true);
      try { const r = await buscarMunicipio(texto); setSugestoes(r); setAberto(r.length > 0); }
      catch { setSugestoes([]); }
      finally { setLoading(false); }
    }, 400);
    return () => clearTimeout(timerRef.current);
  }, [texto]);

  useEffect(() => {
    const fn = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setAberto(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const selecionar = useCallback(item => {
    setTexto(item.nome.split(',')[0].trim());
    setAberto(false);
    onAlvo(item);
    inputRef.current?.blur();
  }, [onAlvo]);

  const limpar = () => { setTexto(''); setSugestoes([]); setAberto(false); onAlvo(null); inputRef.current?.focus(); };

  return (
    <div ref={wrapRef} style={{ position:'absolute', top:12, left:'50%', transform:'translateX(-50%)', width:320, zIndex:1000, fontFamily:'-apple-system,sans-serif' }}>
      <div style={{ display:'flex', alignItems:'center', gap:8, height:42, background:'rgba(10,26,12,0.95)', backdropFilter:'blur(10px)', border:'1px solid rgba(34,197,94,0.3)', borderRadius:10, padding:'0 12px', boxShadow:'0 4px 20px rgba(0,0,0,0.5)' }}>
        <span>🔍</span>
        <input ref={inputRef} type="text" value={texto} onChange={e => setTexto(e.target.value)}
          onFocus={() => sugestoes.length > 0 && setAberto(true)}
          placeholder="Buscar município na Amazônia…"
          style={{ flex:1, background:'transparent', border:'none', outline:'none', color:'#e8f5e9', fontSize:13 }}
          autoComplete="off" />
        {loading && <span style={{ fontSize:14, color:'#22c55e', animation:'girar 1s linear infinite', display:'inline-block' }}>⟳</span>}
        {texto && !loading && <button onClick={limpar} style={{ background:'transparent', border:'none', color:'#4caf50', fontSize:12, cursor:'pointer', padding:'2px 4px' }}>✕</button>}
      </div>

      {aberto && sugestoes.length > 0 && (
        <div style={{ marginTop:4, background:'rgba(10,26,12,0.97)', backdropFilter:'blur(12px)', border:'1px solid rgba(34,197,94,0.2)', borderRadius:10, overflow:'hidden', boxShadow:'0 8px 32px rgba(0,0,0,0.6)' }}>
          <div style={{ padding:'7px 12px 5px', fontSize:9, fontWeight:700, color:'#2d6a32', textTransform:'uppercase', letterSpacing:'0.1em', borderBottom:'1px solid rgba(34,197,94,0.07)' }}>
            Municípios da Amazônia Legal
          </div>
          {sugestoes.map((s, i) => (
            <button key={s.id || i} onClick={() => selecionar(s)}
              style={{ display:'flex', alignItems:'center', gap:10, width:'100%', padding:'9px 12px', background:'transparent', border:'none', borderBottom:'1px solid rgba(34,197,94,0.06)', cursor:'pointer', textAlign:'left' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(34,197,94,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ fontSize:15 }}>{s.tipo === 'administrative' ? '🗺️' : ['city','town'].includes(s.tipo) ? '🏙️' : '🏘️'}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:600, color:'#e8f5e9', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{s.nome.split(',')[0].trim()}</div>
                <div style={{ fontSize:10, color:'#4caf50', marginTop:1, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{s.nome.split(',').slice(1).join(',').trim()}</div>
              </div>
              <span style={{ fontSize:9, color:'#2d6a32' }}>↗</span>
            </button>
          ))}
          <div style={{ padding:'5px 12px', fontSize:9, color:'#1a4a1e', textAlign:'right' }}>via OpenStreetMap · Amazônia Legal</div>
        </div>
      )}

      {aberto && sugestoes.length === 0 && !loading && texto.length >= 3 && (
        <div style={{ marginTop:4, background:'rgba(10,26,12,0.97)', border:'1px solid rgba(34,197,94,0.2)', borderRadius:10, padding:'12px', fontSize:12, color:'#4caf50', textAlign:'center' }}>
          Nenhum resultado na Amazônia Legal
        </div>
      )}
    </div>
  );
}
