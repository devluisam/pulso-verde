# Pulso Verde

Mapa interativo de focos de queimada e alertas de desmatamento na Amazônia, montado
sobre dados abertos da **NASA FIRMS** e do **TerraBrasilis/INPE**.

## Sobre o projeto

Os dados de queimada e desmatamento da Amazônia são públicos, mas chegam em formatos
pouco amigáveis: CSV cru do FIRMS e GeoJSON servido por um GeoServer WFS com filtros
CQL. Para quem não trabalha com geoprocessamento, são números sem leitura possível.

O Pulso Verde consome essas duas fontes direto do navegador e as coloca no mesmo mapa,
com filtro por período, busca por município e painéis que resumem o que está acontecendo
na região.

## Funcionalidades

- **Mapa interativo** — Leaflet com camadas de focos de calor e polígonos de alerta de
  desmatamento, e agrupamento automático de pontos por proximidade.
- **Dados da NASA FIRMS** — focos de calor em tempo quase real, com escolha do satélite
  (VIIRS S-NPP, VIIRS NOAA-20 ou MODIS) e da janela de dias.
- **Dados do TerraBrasilis (DETER/INPE)** — alertas de desmatamento consultados por WFS
  com filtro `CQL_FILTER` por intervalo de datas.
- **Filtro temporal** — recorte por período aplicado às duas fontes.
- **Busca por município** — foco do mapa e recorte das estatísticas.
- **Painel de estatísticas** — números consolidados e gráficos com Recharts.
- **Exportação** — os dados carregados podem ser baixados.
- **Estados de carregamento e erro** — skeletons durante a carga e mensagens específicas
  quando a fonte falha ou a chave não está configurada.

## Arquitetura

```
React (CRA)
   │
   ├── hooks/useAmazoniaData ──→ orquestra as duas fontes
   │        │
   │        ├── services/firmsService ────→ NASA FIRMS (CSV) ──→ parser → GeoJSON
   │        └── services/terrabrasilisService ──→ TerraBrasilis WFS (GeoJSON + CQL)
   │
   ↓
Leaflet (mapa, camadas e clustering) · Recharts (gráficos)
```

Cada chamada externa usa `AbortController` com timeout de 20 segundos e traduz o erro
para uma mensagem legível — timeout, resposta inválida ou chave ausente são tratados
separadamente, em vez de quebrar a interface.

O TerraBrasilis não envia cabeçalhos CORS para uso direto no navegador; por isso o
serviço aceita um `proxyBase` opcional, configurável por variável de ambiente.

## Tecnologias

React 18 · Leaflet · React-Leaflet · react-leaflet-cluster · Recharts

## Instalação

Requisitos: Node.js 18+ e uma chave gratuita da NASA FIRMS
(https://firms.modaps.eosdis.nasa.gov/api/map_key/).

```bash
git clone https://github.com/devluisam/pulso-verde.git
cd pulso-verde
npm install

cp .env.example .env     # preencha a chave do FIRMS
npm start                # http://localhost:3000
```

## Variáveis de ambiente

| Variável | Para quê |
|---|---|
| `REACT_APP_FIRMS_API_KEY` | Chave da API da NASA FIRMS (obrigatória para os focos de calor) |
| `REACT_APP_PROXY_BASE` | URL de um proxy para contornar o CORS do TerraBrasilis (opcional) |

O `.env` está no `.gitignore`.

## Estrutura do projeto

```
src/
├── services/
│   ├── firmsService.js           consulta e parse do CSV da NASA FIRMS
│   └── terrabrasilisService.js   consulta WFS do DETER/INPE
├── hooks/
│   └── useAmazoniaData.js        orquestra as fontes e o estado de carga
├── components/
│   ├── AmazoniaMap.jsx           mapa Leaflet e camadas
│   ├── CamadaQueimadas.jsx       camada de focos de calor
│   ├── PainelEstatisticas.jsx    indicadores e gráficos
│   ├── FiltroTemporal.jsx        recorte por período
│   ├── BuscaMunicipio.jsx        busca e foco no mapa
│   ├── ExportarDados.jsx         exportação
│   └── LegendaMapa.jsx           legenda
└── utils/mapStyles.js            estilos das camadas
```

## Autor

**Luis Henrique Azevedo** — Manaus, AM
[Portfólio](https://devluisam.github.io) · [GitHub](https://github.com/devluisam) · [LinkedIn](https://www.linkedin.com/in/luis-henrique-94a6183b3)
