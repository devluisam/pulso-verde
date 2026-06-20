import React, { useState } from 'react';

const ITENS = [
  { tipo:'titulo', label:'🌳 Preservação' },
  { tipo:'poly', cor:'#22c55e', op:0.6,  label:'Parque Nacional'      },
  { tipo:'poly', cor:'#a78bfa', op:0.6,  label:'Terra Indígena'       },
  { tipo:'poly', cor:'#2dd4bf', op:0.6,  label:'Reserva Extrativista' },
  { tipo:'poly', cor:'#38bdf8', op:0.5,  label:'APA'                  },
  { tipo:'divider' },
  { tipo:'titulo', label:'💧 Rios' },
  { tipo:'line', cor:'#38bdf8', espesso:true,  label:'Rio principal' },
  { tipo:'line', cor:'#7dd3fc', espesso:false, label:'Afluente'      },
  { tipo:'divider' },
  { tipo:'titulo', label:'⚠️ Desmatamento' },
  { tipo:'poly', cor:'#fbbf24', op:0.55, label:'Antes de 2020' },
  { tipo:'poly', cor:'#f97316', op:0.55, label:'2020 – 2022'   },
  { tipo:'poly', cor:'#ef4444', op:0.6,  label:'2023 e depois' },
  { tipo:'divider' },
  { tipo:'titulo', label:'🔥 Queimadas (FRP)' },
  { tipo:'circ', cor:'#fbbf24', label:'< 50 MW — baixo'     },
  { tipo:'circ', cor:'#f97316', label:'50–100 MW — médio'   },
  { tipo:'circ', cor:'#ef4444', label:'100–200 MW — alto'   },
  { tipo:'circ', cor:'#7c0000', label:'> 200 MW — crítico'  },
];

export default function LegendaMapa() {
  const [recolhida, setRecolhida] = useState(false);

  return (
    <div style={{ position:'absolute', bottom:32, left:12, zIndex:500, fontFamily:'-apple-system,sans-serif', maxWidth:190 }}>
      <button onClick={() => setRecolhida(v => !v)}
        style={{ display:'flex', alignItems:'center', gap:6, width:'100%', background:'rgba(10,26,12,0.92)', backdropFilter:'blur(10px)', border:'1px solid rgba(34,197,94,0.25)', borderRadius: recolhida ? 8 : '8px 8px 0 0', padding:'6px 10px', cursor:'pointer', color:'#22c55e', fontSize:11, fontWeight:700 }}>
        <span>📋</span>
        <span style={{ flex:1, textAlign:'left' }}>Legenda</span>
        <span style={{ transform: recolhida ? 'rotate(-90deg)' : 'rotate(0deg)', transition:'transform 0.2s', fontSize:9 }}>▼</span>
      </button>

      {!recolhida && (
        <div style={{ background:'rgba(10,26,12,0.92)', backdropFilter:'blur(10px)', border:'1px solid rgba(34,197,94,0.2)', borderTop:'none', borderRadius:'0 0 8px 8px', padding:'8px 10px', display:'flex', flexDirection:'column', gap:3 }}>
          {ITENS.map((item, i) => {
            if (item.tipo === 'divider') return <div key={i} style={{ height:1, background:'rgba(34,197,94,0.08)', margin:'3px 0' }} />;
            if (item.tipo === 'titulo')  return <div key={i} style={{ fontSize:9, fontWeight:700, color:'#2d6a32', textTransform:'uppercase', letterSpacing:'0.08em', marginTop:2 }}>{item.label}</div>;
            let sim;
            if (item.tipo === 'circ') sim = <div style={{ width:10, height:10, borderRadius:'50%', background:item.cor, flexShrink:0 }} />;
            if (item.tipo === 'poly') sim = <div style={{ width:14, height:10, background:item.cor, opacity:item.op, borderRadius:2, border:`1.5px dashed ${item.cor}`, flexShrink:0 }} />;
            if (item.tipo === 'line') sim = <div style={{ width:18, height:item.espesso ? 3 : 1.5, background:item.cor, borderRadius:2, flexShrink:0 }} />;
            return (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:7 }}>
                {sim}
                <span style={{ fontSize:10, color:'#81c784' }}>{item.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
