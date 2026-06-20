import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchQueimadas, calcularStatsQueimadas } from '../services/firmsService';
import { fetchDesmatamento, calcularStatsDesmatamento } from '../services/terrabrasilisService';
import { historicoDesmatamento, historicoQueimadas, mediasMensaisQueimadas } from '../data/staticData';

const ANO_MIN = 2015;
const ANO_MAX = new Date().getFullYear();

export function useFiltroTemporal() {
  const [anoInicio, setAnoInicio] = useState(ANO_MAX - 1);
  const [anoFim,    setAnoFim]    = useState(ANO_MAX);
  const [modo,      setModo]      = useState('ano');
  const [dataIni,   setDataIni]   = useState(`${ANO_MAX-1}-01-01`);
  const [dataFim2,  setDataFim2]  = useState(`${ANO_MAX}-12-31`);
  const dataInicio = modo === 'ano' ? `${anoInicio}-01-01` : dataIni;
  const dataFim    = modo === 'ano' ? `${anoFim}-12-31`   : dataFim2;
  const anos = Array.from({ length: ANO_MAX - ANO_MIN + 1 }, (_, i) => ANO_MIN + i);
  return { anoInicio, setAnoInicio, anoFim, setAnoFim, modo, setModo,
           dataIni, setDataIni, dataFim2, setDataFim2, dataInicio, dataFim, anos, ANO_MIN, ANO_MAX };
}

export function useQueimadas(dias = 1, satelite = 'VIIRS_SNPP') {
  const [dados,   setDados]   = useState(null);
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro,    setErro]    = useState(null);
  const [ultima,  setUltima]  = useState(null);
  const timer = useRef(null);

  const buscar = useCallback(async () => {
    setLoading(true); setErro(null);
    try {
      const geo = await fetchQueimadas(dias, satelite);
      setDados(geo); setStats(calcularStatsQueimadas(geo)); setUltima(new Date());
    } catch(e) { setErro(e.message); }
    finally { setLoading(false); }
  }, [dias, satelite]);

  useEffect(() => {
    buscar();
    timer.current = setInterval(buscar, 30 * 60 * 1000);
    return () => clearInterval(timer.current);
  }, [buscar]);

  return { dados, stats, loading, erro, ultima, recarregar: buscar };
}

export function useDesmatamento(filtros = {}) {
  const [dados,   setDados]   = useState(null);
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro,    setErro]    = useState(null);
  const dataInicio = filtros.dataInicio || '';
  const dataFim    = filtros.dataFim    || '';

  useEffect(() => {
    let cancelado = false;
    async function buscar() {
      setLoading(true); setErro(null);
      try {
        const proxyBase = process.env.REACT_APP_PROXY_BASE || '';
        const geo = await fetchDesmatamento({ dataInicio, dataFim, proxyBase });
        if (!cancelado) { setDados(geo); setStats(calcularStatsDesmatamento(geo)); }
      } catch(e) { if (!cancelado) setErro(e.message); }
      finally { if (!cancelado) setLoading(false); }
    }
    buscar();
    return () => { cancelado = true; };
  }, [dataInicio, dataFim]);

  return { dados, stats, loading, erro };
}

export function useDadosGraficos(statsDesm) {
  return {
    porAnoDesmatamento: statsDesm?.porAno?.length > 0 ? statsDesm.porAno : historicoDesmatamento,
    porAnoQueimadas:    historicoQueimadas,
    porMesQueimadas:    mediasMensaisQueimadas,
    porMesDesmatamento: statsDesm?.porMes?.some(m => m.ha > 0) ? statsDesm.porMes : null,
    porClasse:          statsDesm?.porClasse || [],
  };
}

export function useContadorAnimado(valorFinal, duracao = 1200) {
  const [valor,    setValor]    = useState(0);
  const [subindo,  setSubindo]  = useState(false);
  const [animando, setAnimando] = useState(false);
  const anterior = useRef(0);
  const rafRef   = useRef(null);

  useEffect(() => {
    const alvo = valorFinal || 0;
    if (alvo === anterior.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setSubindo(alvo > anterior.current);
    setAnimando(true);
    const inicio = Date.now(), de = anterior.current, diff = alvo - de;
    anterior.current = alvo;
    const animar = () => {
      const t = Math.min((Date.now() - inicio) / duracao, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setValor(Math.round(de + diff * ease));
      if (t < 1) { rafRef.current = requestAnimationFrame(animar); }
      else { setValor(alvo); setSubindo(false); setAnimando(false); }
    };
    rafRef.current = requestAnimationFrame(animar);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [valorFinal, duracao]);

  return { valor, subindo, animando };
}
