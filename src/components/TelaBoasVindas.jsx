import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'pulso-verde-bv-v2';

const CAMADAS = [
  { emoji:'🔥', nome:'Queimadas',    desc:'Focos detectados pela NASA FIRMS, atualizados a cada 30 minutos.',   cor:'#f97316' },
  { emoji:'⚠️', nome:'Desmatamento', desc:'Alertas DETER do INPE — áreas desmatadas na Amazônia Legal.',       cor:'#ef4444' },
  { emoji:'🌳', nome:'Preservação',  desc:'Parques Nacionais, Terras Indígenas, RESEXs e APAs da Amazônia.',   cor:'#22c55e' },
  { emoji:'💧', nome:'Rios',         desc:'Principais rios e afluentes da bacia hidrográfica amazônica.',      cor:'#38bdf8' },
];

const DICAS = [
  { icone:'🖱️', texto:'Clique em qualquer elemento do mapa para ver detalhes' },
  { icone:'🔍', texto:'Use a busca para navegar por município na Amazônia' },
  { icone:'📊', texto:'Abra o painel de gráficos para ver o histórico 2015–2024' },
  { icone:'📥', texto:'Exporte os dados filtrados como CSV com um clique' },
];

export default function TelaBoasVindas() {
  const [visivel, setVisivel] = useState(false);
  const [saindo,  setSaindo]  = useState(false);
  const [pagina,  setPagina]  = useState(0);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      const t = setTimeout(() => setVisivel(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  function fechar() {
    setSaindo(true);
    localStorage.setItem(STORAGE_KEY, '1');
    setTimeout(() => setVisivel(false), 350);
  }

  if (!visivel) return null;

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:2000,
      display:'flex', alignItems:'center', justifyContent:'center',
      background:'rgba(0,0,0,0.7)', backdropFilter:'blur(6px)',
      fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      animation: saindo ? 'bvOut 0.35s ease forwards' : 'bvIn 0.3s ease forwards',
    }}>
      <div style={{
        background:'#0f2311', border:'1px solid rgba(34,197,94,0.25)',
        borderRadius:16, width:'100%', maxWidth:480, margin:'0 16px',
        boxShadow:'0 24px 80px rgba(0,0,0,0.8)', overflow:'hidden',
        animation:'bvUp 0.35s ease forwards',
      }}>
        {/* Header */}
        <div style={{ background:'linear-gradient(135deg,#0a2010 0%,#142818 100%)', padding:'28px 28px 20px', borderBottom:'1px solid rgba(34,197,94,0.1)', textAlign:'center' }}>
          <div style={{ fontSize:52, marginBottom:12, filter:'drop-shadow(0 0 16px rgba(34,197,94,0.5))' }}>🌿</div>
          <div style={{ fontSize:24, fontWeight:800, color:'#22c55e', letterSpacing:'-0.5px', fontFamily:'Georgia,serif' }}>Pulso Verde</div>
          <div style={{ fontSize:13, color:'#81c784', marginTop:6 }}>Mapa Inteligente da Amazônia</div>
          <div style={{ display:'inline-block', marginTop:10, fontSize:10, fontWeight:700, padding:'3px 12px', background:'rgba(34,197,94,0.12)', color:'#22c55e', border:'1px solid rgba(34,197,94,0.25)', borderRadius:99 }}>
            InovaTech 2026
          </div>
        </div>

        {/* Indicadores */}
        <div style={{ display:'flex', justifyContent:'center', gap:6, padding:'14px 0 0' }}>
          {[0,1,2].map(p => (
            <div key={p} onClick={() => setPagina(p)}
              style={{ width: p === pagina ? 20 : 6, height:6, borderRadius:99, background: p === pagina ? '#22c55e' : 'rgba(34,197,94,0.2)', transition:'all 0.25s', cursor:'pointer' }} />
          ))}
        </div>

        {/* Conteúdo */}
        <div style={{ padding:'16px 28px 20px', minHeight:220 }}>
          {pagina === 0 && (
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:'#e8f5e9', marginBottom:10 }}>Bem-vindo ao Pulso Verde</div>
              <div style={{ fontSize:13, color:'#81c784', lineHeight:1.7, marginBottom:14 }}>
                Plataforma que integra dados da <strong style={{ color:'#22c55e' }}>NASA</strong> e do <strong style={{ color:'#22c55e' }}>INPE</strong> para monitorar em tempo real as ameaças da Amazônia Legal.
              </div>
              <div style={{ fontSize:13, color:'#4caf50', lineHeight:1.7 }}>
                A Amazônia cobre <strong style={{ color:'#22c55e' }}>5,5 milhões de km²</strong> e abriga <strong style={{ color:'#22c55e' }}>10% das espécies</strong> do planeta. O mapa está restrito à Amazônia Legal brasileira.
              </div>
            </div>
          )}
          {pagina === 1 && (
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:'#e8f5e9', marginBottom:12 }}>4 camadas de monitoramento</div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {CAMADAS.map(c => (
                  <div key={c.nome} style={{ display:'flex', gap:12, alignItems:'flex-start', background:'rgba(34,197,94,0.04)', border:`1px solid ${c.cor}22`, borderLeft:`3px solid ${c.cor}`, borderRadius:8, padding:'8px 12px' }}>
                    <span style={{ fontSize:18, flexShrink:0, marginTop:1 }}>{c.emoji}</span>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:c.cor, marginBottom:2 }}>{c.nome}</div>
                      <div style={{ fontSize:11, color:'#81c784', lineHeight:1.5 }}>{c.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {pagina === 2 && (
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:'#e8f5e9', marginBottom:12 }}>Dicas rápidas de uso</div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {DICAS.map((d, i) => (
                  <div key={i} style={{ display:'flex', gap:12, alignItems:'center' }}>
                    <div style={{ width:36, height:36, borderRadius:'50%', flexShrink:0, background:'rgba(34,197,94,0.1)', border:'1px solid rgba(34,197,94,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>{d.icone}</div>
                    <div style={{ fontSize:12, color:'#81c784', lineHeight:1.5 }}>{d.texto}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Botões */}
        <div style={{ display:'flex', gap:8, padding:'12px 28px 20px', borderTop:'1px solid rgba(34,197,94,0.08)' }}>
          {pagina < 2 ? (
            <>
              <button onClick={fechar} style={{ flex:1, padding:'9px', fontSize:12, fontWeight:500, background:'transparent', color:'#388e3c', border:'1px solid rgba(34,197,94,0.12)', borderRadius:8, cursor:'pointer' }}>Pular</button>
              <button onClick={() => setPagina(p => p+1)} style={{ flex:2, padding:'9px', fontSize:12, fontWeight:700, background:'#22c55e', color:'#0a1a0c', border:'none', borderRadius:8, cursor:'pointer' }}>Próximo →</button>
            </>
          ) : (
            <button onClick={fechar} style={{ flex:1, padding:'11px', fontSize:13, fontWeight:700, background:'#22c55e', color:'#0a1a0c', border:'none', borderRadius:8, cursor:'pointer' }}>🌿 Explorar o mapa</button>
          )}
        </div>
      </div>
    </div>
  );
}
