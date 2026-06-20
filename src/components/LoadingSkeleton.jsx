import React, { useEffect, useState } from 'react';

export default function LoadingSkeleton({ loadingQ, loadingD, primeiraVez }) {
  const [progresso, setProgresso] = useState(5);
  const [mensagem,  setMensagem]  = useState('Iniciando mapa…');
  const [saindo,    setSaindo]    = useState(false);
  const ativo = loadingQ || loadingD || primeiraVez;

  useEffect(() => {
    if (!ativo) {
      setProgresso(100);
      setMensagem('Pronto!');
      const t = setTimeout(() => setSaindo(true), 600);
      return () => clearTimeout(t);
    }
    setSaindo(false);
    setProgresso(5);
    setMensagem('Iniciando mapa…');
    const etapas = [
      { prog:20, msg:'Carregando tile base…',        delay:300  },
      { prog:40, msg:'Buscando focos de queimada…',  delay:800  },
      { prog:60, msg:'Conectando ao INPE…',           delay:1400 },
      { prog:75, msg:'Processando GeoJSON…',          delay:2200 },
      { prog:88, msg:'Renderizando camadas…',         delay:3000 },
      { prog:94, msg:'Quase lá…',                     delay:4000 },
    ];
    const timers = etapas.map(({ prog, msg, delay }) =>
      setTimeout(() => { setProgresso(prog); setMensagem(msg); }, delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [ativo]);

  if (saindo) return null;
  if (!ativo && progresso < 100) return null;

  const pontos = [
    { top:'28%', left:'22%', cor:'#f97316', delay:'0s',   size:10 },
    { top:'41%', left:'38%', cor:'#ef4444', delay:'0.3s', size:14 },
    { top:'35%', left:'55%', cor:'#f97316', delay:'0.6s', size:8  },
    { top:'58%', left:'30%', cor:'#fbbf24', delay:'0.9s', size:9  },
    { top:'62%', left:'65%', cor:'#ef4444', delay:'1.2s', size:12 },
    { top:'45%', left:'72%', cor:'#f97316', delay:'1.5s', size:7  },
    { top:'72%', left:'45%', cor:'#fbbf24', delay:'0.4s', size:11 },
    { top:'80%', left:'25%', cor:'#ef4444', delay:'1.1s', size:10 },
  ];

  return (
    <div style={{
      position:'absolute', inset:0, zIndex:400,
      background:'rgba(7,18,9,0.85)', backdropFilter:'blur(2px)',
      overflow:'hidden',
      animation: saindo ? 'skOut 0.35s ease forwards' : 'skIn 0.25s ease forwards',
    }}>
      {/* Shimmer */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(90deg, rgba(34,197,94,0.05) 0%, rgba(34,197,94,0.12) 40%, rgba(34,197,94,0.05) 100%)',
        backgroundSize:'600px 100%',
        animation:'skShimmer 1.6s infinite linear',
      }} />

      {/* Polígonos fake */}
      {[
        { top:'20%', left:'15%', w:120, h:70, cor:'#22c55e', op:0.08 },
        { top:'55%', left:'60%', w:100, h:65, cor:'#22c55e', op:0.07 },
        { top:'30%', left:'65%', w:80,  h:55, cor:'#a78bfa', op:0.08 },
      ].map((p, i) => (
        <div key={i} style={{ position:'absolute', top:p.top, left:p.left, width:p.w, height:p.h, border:`1.5px dashed ${p.cor}`, borderRadius:4, background:p.cor, opacity:p.op, pointerEvents:'none', zIndex:2 }} />
      ))}

      {/* Linhas de rio fake */}
      {[
        { top:'42%', left:'5%',  width:'55%', rot:'-2deg' },
        { top:'48%', left:'55%', width:'38%', rot:'2deg'  },
      ].map((l, i) => (
        <div key={i} style={{ position:'absolute', top:l.top, left:l.left, width:l.width, height:2, background:'#38bdf8', opacity:0.12, transform:`rotate(${l.rot})`, borderRadius:2, pointerEvents:'none', zIndex:2 }} />
      ))}

      {/* Pontos de queimada */}
      {pontos.map((p, i) => (
        <div key={i} style={{ position:'absolute', top:p.top, left:p.left, width:p.size, height:p.size, borderRadius:'50%', background:p.cor, opacity:0.5, animation:'pulsePoint 1.8s ease-in-out infinite', animationDelay:p.delay, boxShadow:`0 0 8px ${p.cor}`, zIndex:2, pointerEvents:'none' }} />
      ))}

      {/* Linha de scan */}
      <div style={{ position:'absolute', left:0, right:0, height:2, zIndex:3, background:'linear-gradient(90deg,transparent,#22c55e,#4ade80,#22c55e,transparent)', animation:'scanLine 2.4s ease-in-out infinite', boxShadow:'0 0 12px 2px rgba(34,197,94,0.4)', pointerEvents:'none' }} />

      {/* Logo central */}
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-60%)', textAlign:'center', zIndex:10, pointerEvents:'none' }}>
        <div style={{ fontSize:44, marginBottom:8, filter:'drop-shadow(0 0 12px rgba(34,197,94,0.6))' }}>🌿</div>
        <div style={{ fontSize:18, fontWeight:800, color:'#22c55e', letterSpacing:'-0.5px', fontFamily:'Georgia,serif', textShadow:'0 0 20px rgba(34,197,94,0.4)' }}>Pulso Verde</div>
        <div style={{ fontSize:11, color:'#4caf50', marginTop:4 }}>Mapa Inteligente da Amazônia</div>
      </div>

      {/* Barra de progresso */}
      <div style={{ position:'absolute', bottom:28, left:'50%', transform:'translateX(-50%)', width:280, zIndex:10, background:'rgba(10,26,12,0.92)', backdropFilter:'blur(12px)', border:'1px solid rgba(34,197,94,0.25)', borderRadius:12, padding:'12px 16px', boxShadow:'0 4px 24px rgba(0,0,0,0.5)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
          <div style={{ width:8, height:8, borderRadius:'50%', background:'#22c55e', animation:'pulsar 1s infinite', flexShrink:0 }} />
          <span style={{ fontSize:12, color:'#81c784', fontWeight:600, flex:1 }}>{mensagem}</span>
          <span style={{ fontSize:11, color:'#4caf50', fontWeight:700 }}>{progresso}%</span>
        </div>
        <div style={{ width:'100%', height:4, background:'rgba(34,197,94,0.1)', borderRadius:99, overflow:'hidden' }}>
          <div style={{ height:'100%', width:`${progresso}%`, background:'linear-gradient(90deg,#22c55e,#4ade80)', borderRadius:99, transition:'width 0.4s ease', boxShadow:'0 0 8px rgba(34,197,94,0.5)' }} />
        </div>
        <div style={{ display:'flex', justifyContent:'space-between', marginTop:6 }}>
          {['Mapa','Queimadas','Dados','Pronto'].map((e, i) => {
            const ok = [15,45,75,100][i] <= progresso;
            return <span key={e} style={{ fontSize:9, fontWeight:600, color: ok ? '#22c55e' : '#2d6a32', transition:'color 0.3s' }}>{ok ? '✓ ' : ''}{e}</span>;
          })}
        </div>
      </div>
    </div>
  );
}
