import React, { useState, useEffect, useRef } from 'react';

function toCSV(linhas, cols) {
  const cab   = cols.map(c => `"${c.label}"`).join(',');
  const corpo = linhas.map(l => cols.map(c => `"${String(l[c.key] ?? '').replace(/"/g, '""')}"`).join(','));
  return [cab, ...corpo].join('\n');
}

function baixar(conteudo, nome) {
  const blob = new Blob(['\uFEFF' + conteudo], { type:'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = nome; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const hoje = () => new Date().toISOString().slice(0, 10);

export default function ExportarDados({ dadosQ, dadosD, statsQ, statsD, filtro, diasQ }) {
  const [aberto,   setAberto]   = useState(false);
  const [feedback, setFeedback] = useState(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const fn = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setAberto(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const t = setTimeout(() => setFeedback(null), 3000);
    return () => clearTimeout(t);
  }, [feedback]);

  const opcoes = [
    {
      icone:'🔥', titulo:'Focos de queimada',
      desc: `${dadosQ?.features?.length?.toLocaleString('pt-BR') ?? 0} focos · NASA FIRMS`,
      disabled: !dadosQ?.features?.length,
      fn() {
        const cols = [
          { key:'latitude', label:'Latitude' }, { key:'longitude', label:'Longitude' },
          { key:'data', label:'Data' }, { key:'hora', label:'Hora' },
          { key:'periodo', label:'Período' }, { key:'frp', label:'FRP (MW)' },
          { key:'categoria', label:'Intensidade' }, { key:'confianca', label:'Confiança' },
          { key:'satelite', label:'Satélite' },
        ];
        const linhas = dadosQ.features.map(f => ({ latitude:f.geometry.coordinates[1], longitude:f.geometry.coordinates[0], ...f.properties }));
        baixar(toCSV(linhas, cols), `pulso-verde_queimadas_${diasQ}dias_${hoje()}.csv`);
        setFeedback({ ok:true, msg:`✓ ${linhas.length.toLocaleString('pt-BR')} registros exportados` });
        setAberto(false);
      },
    },
    {
      icone:'⚠️', titulo:'Alertas de desmatamento',
      desc: `${dadosD?.features?.length?.toLocaleString('pt-BR') ?? 0} alertas · DETER/INPE`,
      disabled: !dadosD?.features?.length,
      fn() {
        const cols = [
          { key:'classname', label:'Classe' }, { key:'area_ha', label:'Área (ha)' },
          { key:'municipio', label:'Município' }, { key:'estado', label:'Estado' },
          { key:'data', label:'Data alerta' }, { key:'ano', label:'Ano' }, { key:'bioma', label:'Bioma' },
        ];
        const per = filtro?.dataInicio && filtro?.dataFim ? `_${filtro.dataInicio}_${filtro.dataFim}`.replace(/-/g,'') : `_${hoje()}`;
        baixar(toCSV(dadosD.features.map(f => f.properties), cols), `pulso-verde_desmatamento${per}.csv`);
        setFeedback({ ok:true, msg:`✓ ${dadosD.features.length.toLocaleString('pt-BR')} registros exportados` });
        setAberto(false);
      },
    },
    {
      icone:'📊', titulo:'Resumo estatístico',
      desc: 'Indicadores do período atual',
      disabled: !statsQ && !statsD,
      fn() {
        const cols = [{ key:'indicador', label:'Indicador' }, { key:'valor', label:'Valor' }, { key:'unidade', label:'Unidade' }, { key:'fonte', label:'Fonte' }];
        const linhas = [
          { indicador:'Focos de queimada', valor:statsQ?.total??'—', unidade:'focos', fonte:'NASA FIRMS' },
          { indicador:'FRP médio', valor:statsQ?.frpMedio??'—', unidade:'MW', fonte:'NASA FIRMS' },
          { indicador:'Alertas DETER', valor:statsD?.totalAlertas??'—', unidade:'alertas', fonte:'INPE' },
          { indicador:'Área com alerta', valor:statsD?.totalHa??'—', unidade:'ha', fonte:'INPE' },
          { indicador:'Período início', valor:filtro?.dataInicio??'—', unidade:'', fonte:'Filtro' },
          { indicador:'Período fim', valor:filtro?.dataFim??'—', unidade:'', fonte:'Filtro' },
          { indicador:'Data exportação', valor:new Date().toLocaleString('pt-BR'), unidade:'', fonte:'Sistema' },
        ];
        baixar(toCSV(linhas, cols), `pulso-verde_resumo_${hoje()}.csv`);
        setFeedback({ ok:true, msg:'✓ Resumo exportado' });
        setAberto(false);
      },
    },
  ];

  return (
    <div ref={wrapRef} style={{ position:'relative' }}>
      <button onClick={() => setAberto(v => !v)}
        style={{ width:'100%', display:'flex', alignItems:'center', gap:8, padding:'8px 12px', background: aberto ? 'rgba(34,197,94,0.12)' : 'rgba(34,197,94,0.05)', border:`1px solid ${aberto ? 'rgba(34,197,94,0.35)' : 'rgba(34,197,94,0.12)'}`, borderRadius:8, cursor:'pointer' }}>
        <span style={{ fontSize:14 }}>📥</span>
        <span style={{ flex:1, fontSize:12, fontWeight:600, color:'#81c784', textAlign:'left' }}>Exportar dados (CSV)</span>
        <span style={{ fontSize:10, color:'#4caf50', transform: aberto ? 'rotate(180deg)' : 'rotate(0deg)', transition:'transform 0.2s' }}>▼</span>
      </button>

      {aberto && (
        <div style={{ position:'absolute', bottom:'110%', left:0, right:0, background:'#0a1a0c', border:'1px solid rgba(34,197,94,0.2)', borderRadius:10, overflow:'hidden', boxShadow:'0 -8px 32px rgba(0,0,0,0.6)', zIndex:200 }}>
          <div style={{ padding:'8px 12px 6px', fontSize:9, fontWeight:700, color:'#2d6a32', textTransform:'uppercase', letterSpacing:'0.1em', borderBottom:'1px solid rgba(34,197,94,0.08)' }}>Escolha o dataset</div>
          {opcoes.map((op, i) => (
            <button key={i} onClick={op.fn} disabled={op.disabled}
              style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 12px', background:'transparent', border:'none', borderBottom: i < opcoes.length-1 ? '1px solid rgba(34,197,94,0.06)' : 'none', cursor: op.disabled ? 'not-allowed' : 'pointer', opacity: op.disabled ? 0.4 : 1, textAlign:'left' }}
              onMouseEnter={e => { if (!op.disabled) e.currentTarget.style.background = 'rgba(34,197,94,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize:18, flexShrink:0 }}>{op.icone}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:600, color:'#e8f5e9' }}>{op.titulo}</div>
                <div style={{ fontSize:10, color:'#4caf50', marginTop:1 }}>{op.desc}</div>
              </div>
              {!op.disabled && <span style={{ fontSize:10, color:'#2d6a32' }}>↓</span>}
            </button>
          ))}
          <div style={{ padding:'6px 12px', fontSize:9, color:'#1a4a1e', textAlign:'center', borderTop:'1px solid rgba(34,197,94,0.06)' }}>Compatível com Excel, LibreOffice, QGIS</div>
        </div>
      )}

      {feedback && (
        <div style={{ position:'absolute', bottom:'110%', left:0, right:0, background: feedback.ok ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)', border:`1px solid ${feedback.ok ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`, borderRadius:8, padding:'8px 12px', fontSize:12, fontWeight:600, color: feedback.ok ? '#22c55e' : '#ef4444', textAlign:'center', zIndex:200 }}>
          {feedback.msg}
        </div>
      )}
    </div>
  );
}
