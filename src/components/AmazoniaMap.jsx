import React, { useState, useCallback, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON, ScaleControl, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import { useQueimadas, useDesmatamento, useFiltroTemporal, useDadosGraficos } from '../hooks/useAmazoniaData';
import Sidebar from './Sidebar';
import FiltroTemporal from './FiltroTemporal';
import PainelEstatisticas from './PainelEstatisticas';
import CamadaQueimadas from './CamadaQueimadas';
import BuscaMunicipio, { ControladorZoom } from './BuscaMunicipio';
import LoadingSkeleton from './LoadingSkeleton';
import LegendaMapa from './LegendaMapa';
import TelaBoasVindas from './TelaBoasVindas';
import {
  estiloPreservacao, estiloRios, estiloDesmatamento,
  popupPreservacao, popupRio, popupDesmatamento,
} from '../utils/mapStyles';
import { preservacaoData, riosData } from '../data/staticData';

function BotaoRecentrar() {
  const mapa = useMap();
  return (
    <button
      onClick={() => mapa.flyTo([-3.5, -62.0], 6, { animate: true, duration: 1.2 })}
      title="Recentrar na Amazônia"
      style={{
        position:'absolute', top:80, right:10, zIndex:500,
        width:30, height:30, borderRadius:6,
        background:'rgba(10,26,12,0.92)', backdropFilter:'blur(8px)',
        border:'1px solid rgba(34,197,94,0.3)',
        color:'#22c55e', fontSize:16, cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center',
        boxShadow:'0 2px 8px rgba(0,0,0,0.4)',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(34,197,94,0.15)'}
      onMouseLeave={e => e.currentTarget.style.background = 'rgba(10,26,12,0.92)'}
    >
      🌿
    </button>
  );
}

export default function AmazoniaMap() {
  const [camadas, setCamadas] = useState({
    preservacao: true, queimadas: true, rios: true, desmatamento: true,
  });
  const [diasQ,        setDiasQ]        = useState(1);
  const [painelAberto, setPainelAberto] = useState(false);
  const [alvoMapa,     setAlvoMapa]     = useState(null);
  const [primeiraVez,  setPrimeiraVez]  = useState(true);

  const filtro = useFiltroTemporal();

  const { dados: dadosQ, stats: statsQ, loading: loadQ, erro: erroQ, ultima: ultimaQ, recarregar: recarregarQ }
    = useQueimadas(diasQ);

  const { dados: dadosD, stats: statsD, loading: loadD, erro: erroD }
    = useDesmatamento({ dataInicio: filtro.dataInicio, dataFim: filtro.dataFim });

  const dadosGraficos = useDadosGraficos(statsD);

  const toggle    = key => setCamadas(prev => ({ ...prev, [key]: !prev[key] }));
  const handleAlvo = useCallback(alvo => setAlvoMapa(alvo), []);

  useEffect(() => {
    if (primeiraVez && !loadQ && !loadD) {
      const t = setTimeout(() => setPrimeiraVez(false), 400);
      return () => clearTimeout(t);
    }
  }, [loadQ, loadD, primeiraVez]);

  const desmKey = `d|${filtro.dataInicio}|${filtro.dataFim}`;

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden', fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>

      {/* Tela de boas-vindas */}
      <TelaBoasVindas />

      {/* Coluna esquerda: Sidebar + Filtro */}
      <div style={{ display:'flex', flexDirection:'column', flexShrink:0, boxShadow:'2px 0 24px rgba(0,0,0,0.6)', zIndex:100 }}>
        <Sidebar
          camadas={camadas} onToggle={toggle}
          diasQ={diasQ} onDiasQ={setDiasQ} onRecarregarQ={recarregarQ}
          loadingQ={loadQ} erroQ={erroQ} ultimaQ={ultimaQ}
          loadingD={loadD} erroD={erroD}
          statsQ={statsQ} statsD={statsD}
          dadosQ={dadosQ} dadosD={dadosD} filtro={filtro}
          painelAberto={painelAberto} onTogglePainel={() => setPainelAberto(v => !v)}
        />
        <FiltroTemporal filtro={filtro} />
      </div>

      {/* Coluna direita: Mapa + Painel */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <div style={{ flex:1, position:'relative', minHeight:0 }}>

          <MapContainer
            center={[-3.5, -62.0]}
            zoom={6}
            minZoom={5}
            maxZoom={14}
            maxBounds={[[-20.0, -80.0], [6.0, -43.0]]}
            maxBoundsViscosity={1.0}
            style={{ height:'100%', width:'100%' }}
            zoomControl
          >
            {/* Tiles do OpenStreetMap: não exigem chave. O basemap escuro da CARTO
                passou a exigir API key e desenha marca d'água sobre o mapa. */}
            <TileLayer
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; colaboradores do <a href="https://openstreetmap.org">OpenStreetMap</a>'
              maxZoom={19}
            />
            <ScaleControl position="bottomright" imperial={false} />
            <ControladorZoom alvo={alvoMapa} />
            <BotaoRecentrar />

            {/* Camada Preservação */}
            {camadas.preservacao && (
              <GeoJSON key="pres" data={preservacaoData} style={estiloPreservacao} onEachFeature={popupPreservacao} />
            )}

            {/* Camada Rios */}
            {camadas.rios && (
              <GeoJSON key="rios" data={riosData} style={estiloRios} onEachFeature={popupRio} />
            )}

            {/* Camada Desmatamento */}
            {camadas.desmatamento && dadosD && (
              <GeoJSON key={desmKey} data={dadosD} style={estiloDesmatamento} onEachFeature={popupDesmatamento} />
            )}

            {/* Camada Queimadas com cluster */}
            <CamadaQueimadas features={dadosQ?.features} ativo={camadas.queimadas} />

          </MapContainer>

          {/* Legenda */}
          <LegendaMapa />

          {/* Busca por município */}
          <BuscaMunicipio onAlvo={handleAlvo} />

          {/* Skeleton de carregamento inicial */}
          <LoadingSkeleton loadingQ={loadQ} loadingD={loadD} primeiraVez={primeiraVez} />

          {/* Badge de atualização (após carga inicial) */}
          {!primeiraVez && (loadQ || loadD) && (
            <div style={{ position:'absolute', top:12, right:50, zIndex:500, display:'flex', alignItems:'center', gap:8, background:'rgba(10,26,12,0.92)', backdropFilter:'blur(8px)', border:'1px solid rgba(34,197,94,0.2)', borderRadius:99, padding:'6px 14px', fontSize:12, color:'#81c784', pointerEvents:'none' }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background:'#22c55e', animation:'pulsar 1s infinite', flexShrink:0 }} />
              {loadQ && loadD ? 'Atualizando dados…' : loadQ ? 'Atualizando queimadas…' : 'Atualizando desmatamento…'}
            </div>
          )}

          {/* Erros */}
          {(erroQ || erroD) && !loadQ && !loadD && (
            <div style={{ position:'absolute', top:12, right:50, zIndex:500 }}>
              {erroQ && (
                <div style={{ background:'rgba(10,26,12,0.95)', backdropFilter:'blur(8px)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:10, padding:'10px 14px', maxWidth:290, marginBottom:8, fontSize:12 }}>
                  <div style={{ fontWeight:700, color:'#fca5a5', marginBottom:3 }}>⚠ NASA FIRMS</div>
                  <div style={{ color:'#81c784', marginBottom:5, wordBreak:'break-word' }}>{erroQ.slice(0, 120)}</div>
                  <div style={{ fontSize:10, color:'#388e3c', fontStyle:'italic' }}>Configure REACT_APP_FIRMS_API_KEY no .env</div>
                </div>
              )}
              {erroD && (
                <div style={{ background:'rgba(10,26,12,0.95)', backdropFilter:'blur(8px)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:10, padding:'10px 14px', maxWidth:290, fontSize:12 }}>
                  <div style={{ fontWeight:700, color:'#fca5a5', marginBottom:3 }}>⚠ TerraBrasilis</div>
                  <div style={{ color:'#81c784', marginBottom:5, wordBreak:'break-word' }}>{erroD.slice(0, 120)}</div>
                  <div style={{ fontSize:10, color:'#388e3c', fontStyle:'italic' }}>Rode: cd backend && npm install && npm start</div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Painel de estatísticas */}
        <PainelEstatisticas
          dados={{ ...dadosGraficos, statsQ }}
          aberto={painelAberto}
          onFechar={() => setPainelAberto(false)}
        />
      </div>
    </div>
  );
}
