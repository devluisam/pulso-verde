export const preservacaoData = {
  type: 'FeatureCollection',
  features: [
    { type:'Feature', properties:{ nome:'Parque Nacional do Jaú', tipo:'Parque Nacional', area_km2:23000, orgao:'ICMBio', estado:'AM' }, geometry:{ type:'Polygon', coordinates:[[[-62.6,-1.4],[-61.4,-1.4],[-61.4,-2.6],[-62.6,-2.6],[-62.6,-1.4]]] } },
    { type:'Feature', properties:{ nome:'Parque Nacional do Viruá', tipo:'Parque Nacional', area_km2:2270, orgao:'ICMBio', estado:'RR' }, geometry:{ type:'Polygon', coordinates:[[[-61.3,1.5],[-60.4,1.5],[-60.4,0.7],[-61.3,0.7],[-61.3,1.5]]] } },
    { type:'Feature', properties:{ nome:'Parque Nacional Tumucumaque', tipo:'Parque Nacional', area_km2:38800, orgao:'ICMBio', estado:'AP/PA' }, geometry:{ type:'Polygon', coordinates:[[[-54.5,1.8],[-52.0,1.8],[-52.0,0.5],[-54.5,0.5],[-54.5,1.8]]] } },
    { type:'Feature', properties:{ nome:'TI Yanomami', tipo:'Terra Indígena', area_km2:96650, orgao:'FUNAI', estado:'AM/RR' }, geometry:{ type:'Polygon', coordinates:[[[-64.6,2.6],[-61.9,2.6],[-61.9,-0.1],[-64.6,-0.1],[-64.6,2.6]]] } },
    { type:'Feature', properties:{ nome:'TI Waimiri-Atroari', tipo:'Terra Indígena', area_km2:25120, orgao:'FUNAI', estado:'AM' }, geometry:{ type:'Polygon', coordinates:[[[-60.6,-0.4],[-59.4,-0.4],[-59.4,-1.9],[-60.6,-1.9],[-60.6,-0.4]]] } },
    { type:'Feature', properties:{ nome:'TI Alto Rio Negro', tipo:'Terra Indígena', area_km2:79900, orgao:'FUNAI', estado:'AM' }, geometry:{ type:'Polygon', coordinates:[[[-68.5,1.2],[-66.5,1.2],[-66.5,-0.5],[-68.5,-0.5],[-68.5,1.2]]] } },
    { type:'Feature', properties:{ nome:'RESEX Rio Jutaí', tipo:'Reserva Extrativista', area_km2:8900, orgao:'ICMBio', estado:'AM' }, geometry:{ type:'Polygon', coordinates:[[[-66.6,-2.7],[-65.4,-2.7],[-65.4,-3.6],[-66.6,-3.6],[-66.6,-2.7]]] } },
    { type:'Feature', properties:{ nome:'Floresta Nacional do Tapajós', tipo:'Floresta Nacional', area_km2:5450, orgao:'ICMBio', estado:'PA' }, geometry:{ type:'Polygon', coordinates:[[[-55.2,-2.9],[-54.6,-2.9],[-54.6,-4.1],[-55.2,-4.1],[-55.2,-2.9]]] } },
    { type:'Feature', properties:{ nome:'APA Caverna do Maroaga', tipo:'APA', area_km2:380, orgao:'ICMBio', estado:'AM' }, geometry:{ type:'Polygon', coordinates:[[[-60.4,-2.5],[-59.8,-2.5],[-59.8,-3.0],[-60.4,-3.0],[-60.4,-2.5]]] } },
  ],
};

export const riosData = {
  type: 'FeatureCollection',
  features: [
    { type:'Feature', properties:{ nome:'Rio Amazonas', tipo:'Rio Principal', extensao_km:6992 }, geometry:{ type:'LineString', coordinates:[[-73.2,-3.6],[-70,-3.3],[-67,-3.1],[-64,-2.9],[-61,-2.7],[-58,-2.5],[-55,-2.3],[-52,-1.5]] } },
    { type:'Feature', properties:{ nome:'Rio Negro', tipo:'Afluente', extensao_km:1700 }, geometry:{ type:'LineString', coordinates:[[-67.2,1.6],[-66,0.5],[-65,-0.5],[-63.5,-1.5],[-60,-3.1]] } },
    { type:'Feature', properties:{ nome:'Rio Madeira', tipo:'Afluente', extensao_km:3250 }, geometry:{ type:'LineString', coordinates:[[-65.2,-9.1],[-63.5,-7.5],[-62,-6],[-60.5,-4.5],[-58.9,-3.4]] } },
    { type:'Feature', properties:{ nome:'Rio Juruá', tipo:'Afluente', extensao_km:3283 }, geometry:{ type:'LineString', coordinates:[[-72.6,-9.6],[-71,-7.5],[-69.5,-5.5],[-67.5,-3.5],[-65.6,-2.6]] } },
    { type:'Feature', properties:{ nome:'Rio Purus', tipo:'Afluente', extensao_km:3210 }, geometry:{ type:'LineString', coordinates:[[-70.1,-9.6],[-68,-8],[-66.5,-6.5],[-64.5,-5],[-62.5,-3.8]] } },
    { type:'Feature', properties:{ nome:'Rio Tapajós', tipo:'Afluente', extensao_km:2200 }, geometry:{ type:'LineString', coordinates:[[-56.6,-8.6],[-56,-7],[-55.5,-5.5],[-55,-4],[-54.9,-2.6]] } },
    { type:'Feature', properties:{ nome:'Rio Xingu', tipo:'Afluente', extensao_km:2100 }, geometry:{ type:'LineString', coordinates:[[-53.6,-8.6],[-53,-7],[-52.5,-5.5],[-52,-4],[-52,-2.6]] } },
    { type:'Feature', properties:{ nome:'Rio Branco', tipo:'Afluente', extensao_km:685 }, geometry:{ type:'LineString', coordinates:[[-61,3],[-61.2,2],[-61.5,1],[-61.8,0],[-61.8,-1.5]] } },
  ],
};

export const historicoDesmatamento = [
  { ano:2015, ha:612100 }, { ano:2016, ha:797700 }, { ano:2017, ha:689500 },
  { ano:2018, ha:757700 }, { ano:2019, ha:1014100 }, { ano:2020, ha:1087300 },
  { ano:2021, ha:1316800 }, { ano:2022, ha:1162100 }, { ano:2023, ha:900300 },
  { ano:2024, ha:670000 },
];

export const historicoQueimadas = [
  { ano:2015, focos:198800 }, { ano:2016, focos:187500 }, { ano:2017, focos:216000 },
  { ano:2018, focos:230300 }, { ano:2019, focos:308000 }, { ano:2020, focos:241500 },
  { ano:2021, focos:271600 }, { ano:2022, focos:218500 }, { ano:2023, focos:195000 },
  { ano:2024, focos:155000 },
];

export const mediasMensaisQueimadas = [
  { mes:'Jan', focos:3200  }, { mes:'Fev', focos:2800  }, { mes:'Mar', focos:3100  },
  { mes:'Abr', focos:4200  }, { mes:'Mai', focos:8900  }, { mes:'Jun', focos:18500 },
  { mes:'Jul', focos:38000 }, { mes:'Ago', focos:62000 }, { mes:'Set', focos:55000 },
  { mes:'Out', focos:22000 }, { mes:'Nov', focos:8500  }, { mes:'Dez', focos:4100  },
];
