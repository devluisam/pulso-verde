import React from 'react';

export default function FiltroTemporal({ filtro }) {
  const { anoInicio, setAnoInicio, anoFim, setAnoFim, modo, setModo,
          dataIni, setDataIni, dataFim2, setDataFim2, ANO_MIN, ANO_MAX } = filtro;

  const atalhos = [
    { label:'1 ano',  ini: ANO_MAX-1, fim: ANO_MAX },
    { label:'2 anos', ini: ANO_MAX-2, fim: ANO_MAX },
    { label:'5 anos', ini: ANO_MAX-5, fim: ANO_MAX },
    { label:'Tudo',   ini: ANO_MIN,   fim: ANO_MAX },
  ];

  return (
    <div style={{ borderTop:'1px solid rgba(34,197,94,0.08)', padding:'11px 12px 10px', background:'#0a1a0c' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
        <span style={{ fontSize:10, fontWeight:700, color:'#2d6a32', textTransform:'uppercase', letterSpacing:'0.1em' }}>⏱ Filtro temporal</span>
        <div style={{ display:'flex', gap:3 }}>
          {['ano','data'].map(m => {
            const ativo = m === 'ano' ? modo === 'ano' : modo !== 'ano';
            return (
              <button key={m} onClick={() => setModo(m === 'data' ? 'personalizado' : 'ano')}
                style={{ fontSize:10, fontWeight:700, padding:'2px 9px', border:'1px solid', borderRadius:99, cursor:'pointer',
                  background: ativo ? 'rgba(34,197,94,0.15)' : 'transparent',
                  color:      ativo ? '#22c55e' : '#388e3c',
                  borderColor:ativo ? 'rgba(34,197,94,0.3)' : 'transparent' }}>
                {m === 'ano' ? 'Ano' : 'Data'}
              </button>
            );
          })}
        </div>
      </div>

      {modo === 'ano' ? (
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
            <span style={{ color:'#4caf50', fontSize:12 }}>Período:</span>
            <span style={{ color:'#22c55e', fontSize:14, fontWeight:800 }}>{anoInicio} — {anoFim}</span>
          </div>
          {[
            { label:'Início', val:anoInicio, set: v => { if (v <= anoFim)    setAnoInicio(v); } },
            { label:'Fim',    val:anoFim,    set: v => { if (v >= anoInicio) setAnoFim(v);    } },
          ].map(({ label, val, set }) => (
            <div key={label} style={{ marginBottom:6 }}>
              <div style={{ fontSize:10, color:'#2d6a32', marginBottom:2 }}>{label}: <strong style={{ color:'#4caf50' }}>{val}</strong></div>
              <input type="range" min={ANO_MIN} max={ANO_MAX} step={1} value={val}
                onChange={e => set(parseInt(e.target.value))}
                style={{ width:'100%', accentColor:'#22c55e', cursor:'pointer' }} />
            </div>
          ))}
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:10, color:'#2d6a32', marginTop:2 }}>
            <span>{ANO_MIN}</span><span>{ANO_MAX}</span>
          </div>
          <div style={{ display:'flex', gap:4, flexWrap:'wrap', marginTop:8 }}>
            {atalhos.map(({ label, ini, fim }) => {
              const ativo = anoInicio === ini && anoFim === fim;
              return (
                <button key={label} onClick={() => { setAnoInicio(ini); setAnoFim(fim); }}
                  style={{ fontSize:11, fontWeight:600, padding:'3px 10px', border:'1px solid', borderRadius:99, cursor:'pointer',
                    background:  ativo ? 'rgba(34,197,94,0.18)' : 'rgba(34,197,94,0.05)',
                    color:       ativo ? '#22c55e' : '#4caf50',
                    borderColor: ativo ? 'rgba(34,197,94,0.4)' : 'rgba(34,197,94,0.1)' }}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{ display:'flex', gap:8 }}>
          {[{ label:'De', val:dataIni, set:setDataIni }, { label:'Até', val:dataFim2, set:setDataFim2 }].map(({ label, val, set }) => (
            <div key={label} style={{ flex:1 }}>
              <div style={{ fontSize:10, color:'#2d6a32', marginBottom:4 }}>{label}</div>
              <input type="date" value={val} onChange={e => set(e.target.value)}
                style={{ width:'100%', background:'#0a1a0c', color:'#e8f5e9', border:'1px solid rgba(34,197,94,0.15)', borderRadius:6, fontSize:11, padding:'5px 7px' }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
