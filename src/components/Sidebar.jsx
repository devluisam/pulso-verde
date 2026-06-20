import React, { useState, useEffect, useRef } from 'react';
import { useContadorAnimado } from '../hooks/useAmazoniaData';
import ExportarDados from './ExportarDados';

const LAYERS = [
  { key:'preservacao', label:'Preservação',  desc:'UCs, TIs, APPs',       cor:'#22c55e', icone:'🌳' },
  { key:'queimadas',   label:'Queimadas',    desc:'NASA FIRMS ao vivo',    cor:'#f97316', icone:'🔥' },
  { key:'rios',        label:'Rios',         desc:'Bacia hidrográfica',    cor:'#38bdf8', icone:'💧' },
  { key:'desmatamento',label:'Desmatamento', desc:'DETER / INPE',          cor:'#ef4444', icone:'⚠️' },
];

function hexRgb(hex) {
  return `${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)}`;
}

export default function Sidebar({
  camadas, onToggle,
  diasQ, onDiasQ, onRecarregarQ,
  loadingQ, erroQ, ultimaQ,
  loadingD, erroD,
  statsQ, statsD,
  dadosQ, dadosD, filtro,
  painelAberto, onTogglePainel,
}) {
  const { valor: tF,   subindo: sF,   animando: aF   } = useContadorAnimado(statsQ?.total || 0);
  const { valor: tFrp, subindo: sFrp, animando: aFrp } = useContadorAnimado(statsQ?.frpMedio || 0);
  const { valor: tA,   subindo: sA,   animando: aA   } = useContadorAnimado(statsD?.totalAlertas || 0);
  const { valor: tH,   subindo: sH,   animando: aH   } = useContadorAnimado(statsD?.totalHa || 0);

  return (
    <aside style={{ width:290, background:'#0f2311', color:'#e8f5e9', display:'flex', flexDirection:'column', flexShrink:0, zIndex:1000, boxShadow:'2px 0 24px rgba(0,0,0,0.6)', borderRight:'1px solid rgba(34,197,94,0.08)' }}>

      {/* Logo */}
      <div style={{ padding:'16px 16px 12px', borderBottom:'1px solid rgba(34,197,94,0.08)', background:'linear-gradient(180deg,#0a2010 0%,#0f2311 100%)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
          <div style={{ fontSize:26 }}>🌿</div>
          <div>
            <div style={{ fontSize:16, fontWeight:800, color:'#22c55e', letterSpacing:'-0.4px' }}>Pulso Verde</div>
            <div style={{ fontSize:10, color:'#388e3c', marginTop:2 }}>Mapa Inteligente da Amazônia</div>
          </div>
        </div>
        <span style={{ display:'inline-block', fontSize:10, fontWeight:700, padding:'3px 10px', background:'rgba(34,197,94,0.12)', color:'#22c55e', border:'1px solid rgba(34,197,94,0.25)', borderRadius:99 }}>
          InovaTech 2026
        </span>
      </div>

      {/* Scroll */}
      <div style={{ flex:1, overflowY:'auto', padding:'8px 12px 12px' }}>

        {/* APIs */}
        <Secao titulo="APIs">
          <ApiStatus nome="NASA FIRMS"    loading={loadingQ} erro={erroQ} ultima={ultimaQ} />
          <ApiStatus nome="TerraBrasilis" loading={loadingD} erro={erroD} />
        </Secao>

        {/* Camadas */}
        <Secao titulo="Camadas do mapa">
          {LAYERS.map(({ key, label, desc, cor, icone }) => (
            <label key={key} style={{ display:'flex', alignItems:'center', gap:9, padding:'8px 10px', borderRadius:8, cursor:'pointer', marginBottom:3, border:'1px solid transparent', background: camadas[key] ? `rgba(${hexRgb(cor)},0.07)` : 'transparent' }}>
              <input type="checkbox" checked={camadas[key]} onChange={() => onToggle(key)}
                style={{ accentColor:cor, width:14, height:14, cursor:'pointer', flexShrink:0 }} />
              <span style={{ fontSize:15, flexShrink:0 }}>{icone}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:600, color: camadas[key] ? '#e8f5e9' : '#4caf50' }}>{label}</div>
                <div style={{ fontSize:10, color:'#388e3c', marginTop:1 }}>{desc}</div>
              </div>
              <div style={{ width:6, height:6, borderRadius:'50%', background: camadas[key] ? cor : 'transparent', border:`1.5px solid ${cor}`, flexShrink:0 }} />
            </label>
          ))}
        </Secao>

        {/* Janela queimadas */}
        <Secao titulo="Janela — queimadas">
          <div style={{ display:'flex', gap:5, flexWrap:'wrap', marginBottom:8 }}>
            {[1,2,3,5,7].map(d => (
              <button key={d} onClick={() => onDiasQ(d)} style={{ fontSize:12, fontWeight: diasQ===d ? 700 : 500, padding:'4px 12px', background: diasQ===d ? '#f97316' : 'rgba(249,115,22,0.08)', color: diasQ===d ? '#0a1a0c' : '#f97316', border:`1px solid ${diasQ===d ? '#f97316' : 'rgba(249,115,22,0.2)'}`, borderRadius:99, cursor:'pointer' }}>
                {d}d
              </button>
            ))}
          </div>
          <button onClick={onRecarregarQ} style={{ width:'100%', fontSize:12, fontWeight:500, padding:'7px', background:'rgba(34,197,94,0.06)', color:'#4caf50', border:'1px solid rgba(34,197,94,0.15)', borderRadius:8, cursor:'pointer' }}>
            ↻ Atualizar agora
          </button>
        </Secao>

        {/* Resumo */}
        <Secao titulo="Resumo do período">
          <Metrica label="Focos de queimada" valor={tF}   sufixo=" focos" cor="#f97316" loading={loadingQ} subindo={sF}   animando={aF}   icone="🔥" maximo={400000} />
          <Metrica label="FRP médio"         valor={tFrp} sufixo=" MW"   cor="#fbbf24" loading={loadingQ} subindo={sFrp} animando={aFrp} icone="⚡" maximo={300}    />
          <Metrica label="Alertas DETER"     valor={tA}   sufixo=""      cor="#ef4444" loading={loadingD} subindo={sA}   animando={aA}   icone="⚠️" maximo={2000}   />
          <Metrica label="Área com alerta"   valor={tH}   sufixo=" ha"   cor="#dc2626" loading={loadingD} subindo={sH}   animando={aH}   icone="🗺️" maximo={200000} />
        </Secao>

        {/* Export */}
        <Secao titulo="Exportar dados">
          <ExportarDados dadosQ={dadosQ} dadosD={dadosD} statsQ={statsQ} statsD={statsD} filtro={filtro} diasQ={diasQ} />
        </Secao>

        {/* Fontes */}
        <Secao titulo="Fontes de dados">
          <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
            {[
              ['INPE — DETER/PRODES', 'https://terrabrasilis.dpi.inpe.br'],
              ['NASA FIRMS',          'https://firms.modaps.eosdis.nasa.gov'],
              ['MapBiomas',           'https://mapbiomas.org'],
              ['ANA — Hidrologia',    'https://www.gov.br/ana'],
              ['MMA — Unid. Conservação', 'https://www.gov.br/mma'],
            ].map(([nome, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" style={{ fontSize:11, color:'#38bdf8', textDecoration:'none' }}>{nome} ↗</a>
            ))}
          </div>
        </Secao>

      </div>

      {/* Botão gráficos */}
      <button onClick={onTogglePainel} style={{ width:'100%', padding:'11px', fontSize:12, fontWeight:700, border:'1px solid', borderLeft:'none', borderRight:'none', borderBottom:'none', cursor:'pointer', background: painelAberto ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)', color: painelAberto ? '#22c55e' : '#81c784', borderColor: painelAberto ? 'rgba(34,197,94,0.35)' : 'rgba(255,255,255,0.08)' }}>
        {painelAberto ? '▼ Fechar gráficos' : '▲ Gráficos e estatísticas'}
      </button>
    </aside>
  );
}

function Secao({ titulo, children }) {
  return (
    <div style={{ marginBottom:18 }}>
      <div style={{ fontSize:10, fontWeight:700, color:'#2d6a32', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:8, paddingBottom:5, borderBottom:'1px solid rgba(34,197,94,0.08)' }}>{titulo}</div>
      {children}
    </div>
  );
}

function ApiStatus({ nome, loading, erro, ultima }) {
  const cor = erro ? '#ef4444' : loading ? '#fbbf24' : '#22c55e';
  const txt = erro ? 'Erro' : loading ? 'Buscando…' : 'Online';
  const hint = ultima ? ultima.toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' }) : null;
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6, background:'rgba(34,197,94,0.04)', borderRadius:8, padding:'7px 10px', border:'1px solid rgba(34,197,94,0.08)' }}>
      <div style={{ width:7, height:7, borderRadius:'50%', background:cor, flexShrink:0 }} />
      <div style={{ flex:1 }}>
        <div style={{ fontSize:12, color:'#81c784', fontWeight:500 }}>{nome}</div>
        {hint && <div style={{ fontSize:10, color:'#388e3c' }}>Atualizado {hint}</div>}
      </div>
      <span style={{ fontSize:11, fontWeight:700, color:cor }}>{txt}</span>
    </div>
  );
}

function Metrica({ label, valor, sufixo, cor, loading, subindo, animando, icone, maximo }) {
  const [flash, setFlash] = useState(false);
  const vRef = useRef(0);

  useEffect(() => {
    if (loading || !valor) return;
    if (valor !== vRef.current) {
      vRef.current = valor;
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 800);
      return () => clearTimeout(t);
    }
  }, [valor, loading]);

  const exibir = loading ? null : valor == null ? '—' : valor.toLocaleString('pt-BR');
  const pct = maximo && valor ? Math.min((valor / maximo) * 100, 100) : 0;

  return (
    <div style={{ display:'flex', alignItems:'stretch', background:'rgba(34,197,94,0.04)', borderRadius:8, border: flash ? `1px solid ${cor}66` : '1px solid rgba(34,197,94,0.08)', overflow:'hidden', marginBottom:6, boxShadow: flash ? `0 0 16px ${cor}18` : 'none', transition:'border-color 0.5s,box-shadow 0.5s' }}>
      <div style={{ width:3, background:cor, flexShrink:0, borderRadius:'3px 0 0 3px', opacity: loading ? 0.3 : 1 }} />
      <div style={{ flex:1, padding:'7px 10px 8px', minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:5, marginBottom:5 }}>
          <span style={{ fontSize:11 }}>{icone}</span>
          <span style={{ fontSize:10, color:'#388e3c', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', flex:1 }}>{label}</span>
          {!loading && flash && valor > 0 && (
            <span style={{ fontSize:11, fontWeight:700, color: subindo ? '#ef4444' : '#22c55e', animation:'fadeIn 0.2s ease' }}>{subindo ? '▲' : '▼'}</span>
          )}
        </div>
        {loading ? (
          <div style={{ height:22, width:'70%', borderRadius:5, background:'linear-gradient(90deg,rgba(34,197,94,0.05) 25%,rgba(34,197,94,0.13) 50%,rgba(34,197,94,0.05) 75%)', backgroundSize:'200% 100%', animation:'shimmer 1.4s infinite linear' }} />
        ) : (
          <>
            <div style={{ display:'flex', alignItems:'baseline', gap:4 }}>
              <span style={{ fontSize:21, fontWeight:800, color: flash && animando ? cor : '#e8f5e9', transition:'color 0.4s', fontVariantNumeric:'tabular-nums', letterSpacing:'-0.8px' }}>
                {exibir}
              </span>
              {sufixo && exibir !== '—' && <span style={{ fontSize:10, color:'#4caf50', fontWeight:600 }}>{sufixo}</span>}
            </div>
            {pct > 0 && (
              <div style={{ marginTop:5, height:3, background:'rgba(34,197,94,0.08)', borderRadius:99, overflow:'hidden' }}>
                <div style={{ height:'100%', width:`${pct}%`, background:`linear-gradient(90deg,${cor}88,${cor})`, borderRadius:99, transition:'width 1.2s ease' }} />
              </div>
            )}
          </>
        )}
      </div>
      {!loading && valor > 0 && (
        <div style={{ alignSelf:'center', marginRight:10, width:6, height:6, borderRadius:'50%', background:cor, opacity: flash ? 1 : 0.35, transition:'opacity 0.4s', flexShrink:0, boxShadow: flash ? `0 0 6px ${cor}` : 'none' }} />
      )}
    </div>
  );
}
