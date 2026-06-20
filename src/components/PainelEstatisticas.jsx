import React, { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';

const TT = ({ active, payload, label, unidade = '' }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'#0a1a0c', border:'1px solid rgba(34,197,94,0.2)', borderRadius:8, padding:'8px 12px', fontSize:11, boxShadow:'0 4px 20px rgba(0,0,0,0.7)' }}>
      <div style={{ color:'#388e3c', marginBottom:4 }}>{label}</div>
      {payload.map((p, i) => <div key={i} style={{ color: p.color || '#e8f5e9', fontWeight:700 }}>{p.value?.toLocaleString('pt-BR')} {unidade || p.name}</div>)}
    </div>
  );
};

function GCard({ titulo, children, flex = 1 }) {
  return (
    <div style={{ flex, padding:'10px 14px', minWidth:0, borderRight:'1px solid rgba(34,197,94,0.06)' }}>
      <div style={{ fontSize:10, color:'#2d6a32', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:7 }}>{titulo}</div>
      {children}
    </div>
  );
}

export default function PainelEstatisticas({ dados, aberto, onFechar }) {
  const [aba, setAba] = useState('desmatamento');
  if (!aberto) return null;

  const { porAnoDesmatamento, porAnoQueimadas, porMesQueimadas, porMesDesmatamento, statsQ } = dados;

  return (
    <div style={{ height:285, background:'#071209', borderTop:'1px solid rgba(34,197,94,0.1)', display:'flex', flexDirection:'column' }}>
      {/* Abas */}
      <div style={{ display:'flex', alignItems:'center', borderBottom:'1px solid rgba(34,197,94,0.08)', padding:'0 8px', flexShrink:0, background:'#0a1a0c' }}>
        {[['desmatamento','⚠️ Desmatamento'],['queimadas','🔥 Queimadas'],['comparativo','📊 Comparativo']].map(([key, label]) => (
          <button key={key} onClick={() => setAba(key)} style={{ padding:'8px 14px', fontSize:12, fontWeight:600, border:'none', cursor:'pointer', background: aba===key ? 'rgba(34,197,94,0.08)' : 'transparent', color: aba===key ? '#e8f5e9' : '#388e3c', borderBottom:`2px solid ${aba===key ? '#22c55e' : 'transparent'}` }}>
            {label}
          </button>
        ))}
        <button onClick={onFechar} style={{ marginLeft:'auto', background:'transparent', border:'none', color:'#388e3c', fontSize:14, cursor:'pointer', padding:'4px 8px' }}>✕</button>
      </div>

      {/* Conteúdo */}
      <div style={{ flex:1, display:'flex', overflow:'hidden' }}>

        {aba === 'desmatamento' && (
          <>
            <GCard titulo="Área desmatada por ano — PRODES/INPE (ha)" flex={2}>
              <ResponsiveContainer width="100%" height={175}>
                <AreaChart data={porAnoDesmatamento} margin={{ top:5, right:10, bottom:0, left:0 }}>
                  <defs>
                    <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.06)" />
                  <XAxis dataKey="ano"  tick={{ fill:'#388e3c', fontSize:10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:'#388e3c', fontSize:9 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<TT unidade="ha" />} />
                  <Area type="monotone" dataKey="ha" name="ha" stroke="#ef4444" strokeWidth={2} fill="url(#gD)" dot={{ fill:'#ef4444', r:3 }} />
                </AreaChart>
              </ResponsiveContainer>
            </GCard>
            {porMesDesmatamento && (
              <GCard titulo="Por mês (período filtrado)">
                <ResponsiveContainer width="100%" height={175}>
                  <BarChart data={porMesDesmatamento} margin={{ top:5, right:8, bottom:0, left:0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.06)" />
                    <XAxis dataKey="nomeMes" tick={{ fill:'#388e3c', fontSize:9 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:'#388e3c', fontSize:8 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                    <Tooltip content={<TT unidade="ha" />} />
                    <Bar dataKey="ha" name="ha" fill="#f97316" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </GCard>
            )}
          </>
        )}

        {aba === 'queimadas' && (
          <>
            <GCard titulo="Focos por ano — INPE/BDQueimadas" flex={2}>
              <ResponsiveContainer width="100%" height={175}>
                <AreaChart data={porAnoQueimadas} margin={{ top:5, right:10, bottom:0, left:0 }}>
                  <defs>
                    <linearGradient id="gQ" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#f97316" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.06)" />
                  <XAxis dataKey="ano"  tick={{ fill:'#388e3c', fontSize:10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:'#388e3c', fontSize:9 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<TT unidade="focos" />} />
                  <Area type="monotone" dataKey="focos" name="focos" stroke="#f97316" strokeWidth={2} fill="url(#gQ)" dot={{ fill:'#f97316', r:3 }} />
                </AreaChart>
              </ResponsiveContainer>
            </GCard>
            <GCard titulo="Sazonalidade — média histórica">
              <ResponsiveContainer width="100%" height={175}>
                <BarChart data={porMesQueimadas} margin={{ top:5, right:8, bottom:0, left:0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.06)" />
                  <XAxis dataKey="mes" tick={{ fill:'#388e3c', fontSize:9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:'#388e3c', fontSize:8 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<TT unidade="focos" />} />
                  <Bar dataKey="focos" name="focos" fill="#f97316" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </GCard>
          </>
        )}

        {aba === 'comparativo' && (
          <GCard titulo="Desmatamento × Queimadas — histórico 2015–2024" flex={3}>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart
                data={porAnoDesmatamento.map(d => ({ ano:d.ano, desmatamento:d.ha, queimadas: porAnoQueimadas.find(q => q.ano === d.ano)?.focos ?? null }))}
                margin={{ top:8, right:24, bottom:0, left:0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(34,197,94,0.06)" />
                <XAxis dataKey="ano" tick={{ fill:'#388e3c', fontSize:10 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="e" tick={{ fill:'#ef4444', fontSize:9 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k ha`} />
                <YAxis yAxisId="d" orientation="right" tick={{ fill:'#f97316', fontSize:9 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  return (
                    <div style={{ background:'#0a1a0c', border:'1px solid rgba(34,197,94,0.2)', borderRadius:8, padding:'8px 12px', fontSize:11 }}>
                      <div style={{ color:'#388e3c', marginBottom:4 }}>{label}</div>
                      {payload.map((p, i) => <div key={i} style={{ color:p.color, fontWeight:700 }}>{p.name}: {p.value?.toLocaleString('pt-BR')} {p.name==='Desmatamento'?'ha':'focos'}</div>)}
                    </div>
                  );
                }} />
                <Legend wrapperStyle={{ fontSize:11, paddingTop:8 }} formatter={v => <span style={{ color:'#81c784' }}>{v}</span>} />
                <Line yAxisId="e" type="monotone" dataKey="desmatamento" name="Desmatamento" stroke="#ef4444" strokeWidth={2.5} dot={{ r:3, fill:'#ef4444' }} />
                <Line yAxisId="d" type="monotone" dataKey="queimadas"    name="Queimadas"    stroke="#f97316" strokeWidth={2} strokeDasharray="5 3" dot={{ r:3, fill:'#f97316' }} />
              </LineChart>
            </ResponsiveContainer>
          </GCard>
        )}

      </div>
    </div>
  );
}
