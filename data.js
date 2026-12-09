// data.js — Base de datos precargada
const ALIMENTOS_BASE = [
  // Proteínas
  {n:"Pechuga de pollo cruda",cat:"Proteína",k:120,p:22,c:0,g:3},
  {n:"Muslo de pollo crudo",cat:"Proteína",k:160,p:18,c:0,g:9},
  {n:"Huevo entero",cat:"Proteína",k:143,p:13,c:1,g:10},
  {n:"Atún en agua (drenado)",cat:"Proteína",k:116,p:26,c:0,g:1},
  {n:"Leche entera",cat:"Proteína",k:61,p:3.2,c:4.8,g:3.3},
  {n:"Yogurt natural",cat:"Proteína",k:59,p:3.5,c:4.7,g:3.3},
  {n:"Lentejas crudas",cat:"Proteína",k:336,p:24,c:60,g:1},
  {n:"Frijol canario crudo",cat:"Proteína",k:330,p:22,c:60,g:1},
  {n:"Pescado económico (bonito)",cat:"Proteína",k:130,p:23,c:0,g:4},
  // Carbohidratos
  {n:"Arroz blanco crudo",cat:"Carbohidrato",k:365,p:7,c:80,g:1},
  {n:"Avena",cat:"Carbohidrato",k:389,p:17,c:66,g:7},
  {n:"Papa blanca",cat:"Carbohidrato",k:77,p:2,c:17,g:0},
  {n:"Camote",cat:"Carbohidrato",k:86,p:1.6,c:20,g:0},
  {n:"Pan francés",cat:"Carbohidrato",k:270,p:8,c:55,g:2},
  {n:"Quinua cruda",cat:"Carbohidrato",k:368,p:14,c:64,g:6},
  // Verduras
  {n:"Zanahoria",cat:"Verdura",k:41,p:0.9,c:10,g:0.2},
  {n:"Cebolla",cat:"Verdura",k:40,p:1.1,c:9,g:0.1},
  {n:"Tomate",cat:"Verdura",k:18,p:0.9,c:3.9,g:0.2},
  {n:"Zapallo",cat:"Verdura",k:26,p:1,c:6.5,g:0.1},
  {n:"Espinaca",cat:"Verdura",k:23,p:2.9,c:3.6,g:0.4},
  // Frutas
  {n:"Plátano",cat:"Fruta",k:89,p:1.1,c:23,g:0.3},
  {n:"Naranja",cat:"Fruta",k:47,p:0.9,c:12,g:0.1},
  {n:"Manzana",cat:"Fruta",k:52,p:0.3,c:14,g:0.2},
  // Grasas
  {n:"Aceite vegetal",cat:"Grasa",k:884,p:0,c:0,g:100},
  {n:"Palta",cat:"Grasa",k:160,p:2,c:9,g:15},
  {n:"Maní",cat:"Grasa",k:567,p:26,c:16,g:49}
];

// Perfiles de lugar con ejercicios por patrón
const PERFILES_LUGAR = {
  casa_padres: {
    nombre: "Casa de tus padres",
    equipamiento: "Mancuernas, banco, barra, accesorios",
    patrones: {
      empuje: [
        {n:"Press banca mancuernas", tipo:"kg", gif:"EIeI8Vf"},
        {n:"Press hombro sentado mancuernas", tipo:"kg", gif:"qXTaZnJ"}
      ],
      tiron: [
        {n:"Remo con mancuerna", tipo:"kg", gif:"ila4NZS"},
        {n:"Face pull con banda", tipo:"kg", gif:"2gPfomN"}
      ],
      pierna: [
        {n:"Sentadilla goblet", tipo:"kg", gif:"qXTaZnJ"},
        {n:"Puente de glúteo", tipo:"reps", gif:"EIeI8Vf"}
      ],
      core: [
        {n:"Pallof press con banda", tipo:"kg", gif:"2gPfomN"},
        {n:"Dead bug", tipo:"reps", gif:"ila4NZS"}
      ]
    }
  },
  casa_propia: {
    nombre: "Tu casa (bandas)",
    equipamiento: "Bandas elásticas, peso corporal",
    patrones: {
      empuje: [
        {n:"Flexiones", tipo:"reps", gif:"EIeI8Vf"},
        {n:"Press con banda", tipo:"kg", gif:"qXTaZnJ"}
      ],
      tiron: [
        {n:"Remo con banda", tipo:"kg", gif:"ila4NZS"},
        {n:"Face pull con banda", tipo:"kg", gif:"2gPfomN"}
      ],
      pierna: [
        {n:"Sentadilla a cajón", tipo:"reps", gif:"qXTaZnJ"},
        {n:"Puente de glúteo", tipo:"reps", gif:"EIeI8Vf"}
      ],
      core: [
        {n:"Dead bug", tipo:"reps", gif:"ila4NZS"},
        {n:"Plancha", tipo:"seg", gif:"2gPfomN"}
      ]
    }
  },
  gimnasio: {
    nombre: "Gimnasio",
    equipamiento: "Máquinas, pesos libres",
    patrones: {
      empuje: [
        {n:"Press pecho máquina", tipo:"kg", gif:"EIeI8Vf"},
        {n:"Press banca mancuernas", tipo:"kg", gif:"qXTaZnJ"}
      ],
      tiron: [
        {n:"Remo sentado máquina", tipo:"kg", gif:"ila4NZS"},
        {n:"Jalón al pecho", tipo:"kg", gif:"2gPfomN"}
      ],
      pierna: [
        {n:"Prensa de piernas", tipo:"kg", gif:"qXTaZnJ"},
        {n:"Sentadilla goblet", tipo:"kg", gif:"EIeI8Vf"}
      ],
      core: [
        {n:"Pallof press polea", tipo:"kg", gif:"ila4NZS"},
        {n:"Plancha", tipo:"seg", gif:"2gPfomN"}
      ]
    }
  },
  viaje: {
    nombre: "Viaje / Cusco (bandas + PC)",
    equipamiento: "Bandas elásticas, peso corporal",
    patrones: {
      empuje: [
        {n:"Flexiones (pies elevados)", tipo:"reps", gif:"EIeI8Vf"},
        {n:"Press con banda", tipo:"kg", gif:"qXTaZnJ"}
      ],
      tiron: [
        {n:"Remo con banda", tipo:"kg", gif:"ila4NZS"},
        {n:"Remo invertido en mesa", tipo:"reps", gif:"2gPfomN"}
      ],
      pierna: [
        {n:"Sentadilla búlgara", tipo:"reps", gif:"qXTaZnJ"},
        {n:"Peso muerto a 1 pierna con banda", tipo:"kg", gif:"EIeI8Vf"}
      ],
      core: [
        {n:"Dead bug", tipo:"reps", gif:"ila4NZS"},
        {n:"Plancha", tipo:"seg", gif:"2gPfomN"}
      ]
    }
  }
};

// Plantillas de plan
const PLANTILLAS_PLAN = {
  full_body_3d: {
    nombre: "Full Body 3 días (L/M/V)",
    dias: {
      lunes: {tipo:"fuerza", nombre:"Full Body A", patrones:["empuje","tiron","pierna","core"]},
      martes: {tipo:"movilidad", nombre:"Movilidad + caminata"},
      miercoles: {tipo:"fuerza", nombre:"Full Body B", patrones:["empuje","tiron","pierna","core"]},
      jueves: {tipo:"pelvico", nombre:"Suelo pélvico + caminata"},
      viernes: {tipo:"fuerza", nombre:"Full Body C", patrones:["empuje","tiron","pierna","core"]},
      sabado: {tipo:"movilidad", nombre:"Movilidad + caminata larga"},
      domingo: {tipo:"pelvico", nombre:"Suelo pélvico + descanso activo"}
    }
  },
  torso_pierna_4d: {
    nombre: "Torso/Pierna 4 días",
    dias: {
      lunes: {tipo:"fuerza", nombre:"Torso", patrones:["empuje","tiron","core"]},
      martes: {tipo:"fuerza", nombre:"Pierna", patrones:["pierna"]},
      miercoles: {tipo:"movilidad", nombre:"Movilidad"},
      jueves: {tipo:"fuerza", nombre:"Torso", patrones:["empuje","tiron","core"]},
      viernes: {tipo:"fuerza", nombre:"Pierna", patrones:["pierna"]},
      sabado: {tipo:"movilidad", nombre:"Movilidad + caminata"},
      domingo: {tipo:"pelvico", nombre:"Suelo pélvico"}
    }
  }
};

// Actividades extra con MET
const ACTIVIDADES_EXTRA = [
  {n:"Muay Thai (sombra)", met:7.2},
  {n:"Muay Thai (saco)", met:8.1},
  {n:"Muay Thai (paos)", met:8.3},
  {n:"Muay Thai (sparring)", met:9.4},
  {n:"Caminata rápida", met:4.3},
  {n:"Trote suave", met:7.0},
  {n:"Bicicleta suave", met:5.0},
  {n:"Fútbol recreativo", met:7.0}
];

// Ejercicios de movilidad (registro simple)
const MOVILIDAD_EJERCICIOS = [
  {n:"Gato-camello", reps:"8-10"},
  {n:"Círculos de cadera", reps:"8 por lado"},
  {n:"Sentadilla profunda sostenida", reps:"30-60 seg"},
  {n:"Rotación torácica", reps:"8 por lado"},
  {n:"Movilidad de hombros con banda", reps:"10 por lado"},
  {n:"Sapito (frog stretch)", reps:"1-2 min"},
  {n:"Mariposa (butterfly)", reps:"1-2 min"},
  {n:"90/90 de cadera", reps:"8 por lado"}
];

// Suelo pélvico
const PELVICO_EJERCICIOS = [
  {n:"Respiración diafragmática + coordinación", reps:"5 min"},
  {n:"Activación suave (60-80%)", reps:"8-10 contracciones"},
  {n:"Abducción de cadera tumbado de lado", reps:"2×12-15 por lado"},
  {n:"Clamshell", reps:"2×12-15 por lado"},
  {n:"Plancha frontal modificada", reps:"2×20-30 seg"},
  {n:"Locust modificado", reps:"2×10-12"}
];