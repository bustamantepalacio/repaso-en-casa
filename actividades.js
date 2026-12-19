const actividades = [
  {
    id: 'lectura',
    titulo: 'Lectura',
    icono: 'Aa',
    descripcion: 'Juega con letras, sílabas y palabras cortas.',
    preguntas: [
      { texto: '¿Con qué letra empieza «luna»?', opciones: ['M', 'L', 'S'], correcta: 1 },
      { texto: 'Completa la palabra «ca__» para formar «casa».', opciones: ['sa', 'ma', 'pa'], correcta: 0 },
      { texto: '¿Qué palabra tiene dos sílabas?', opciones: ['Sol', 'Mariposa', 'Gato'], correcta: 2 },
      { texto: '¿Qué palabra rima con «ratón»?', opciones: ['Mesa', 'Botón', 'Nube'], correcta: 1 },
      { texto: 'Ana tiene un perro. ¿Qué animal tiene Ana?', opciones: ['Un perro', 'Un pato', 'Un gato'], correcta: 0 },
    ],
  },
  {
    id: 'matematicas',
    titulo: 'Matemáticas',
    icono: '1·2·3',
    descripcion: 'Cuenta, suma y juega con los números.',
    preguntas: [
      { texto: '¿Qué número viene después del 6?', opciones: ['5', '7', '8'], correcta: 1 },
      { texto: 'Tienes 3 manzanas y te dan 2 más. ¿Cuántas tienes?', opciones: ['5', '4', '6'], correcta: 0 },
      { texto: '¿Cuál es el número más grande?', opciones: ['4', '2', '9'], correcta: 2 },
      { texto: 'Hay 6 globos y se va 1. ¿Cuántos quedan?', opciones: ['7', '5', '3'], correcta: 1 },
      { texto: '¿Qué número falta?  1, 2, __, 4', opciones: ['5', '0', '3'], correcta: 2 },
    ],
  },
  {
    id: 'logica',
    titulo: 'Lógica',
    icono: '◆',
    descripcion: 'Descubre patrones y resuelve acertijos.',
    preguntas: [
      { texto: 'Sigue el patrón: sol, luna, sol, luna…', opciones: ['Luna', 'Estrella', 'Sol'], correcta: 2 },
      { texto: '¿Cuál de estos animales puede volar?', opciones: ['Pájaro', 'Perro', 'Pez'], correcta: 0 },
      { texto: '¿Qué objeto usarías para dibujar?', opciones: ['Zapato', 'Lápiz', 'Vaso'], correcta: 1 },
      { texto: '¿Cuál de estas cosas no es una fruta?', opciones: ['Pera', 'Plátano', 'Silla'], correcta: 2 },
      { texto: 'Sigue el patrón: 2, 4, 6…', opciones: ['8', '7', '9'], correcta: 0 },
    ],
  },
];
