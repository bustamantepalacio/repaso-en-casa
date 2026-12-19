const actividades = [
  {
    id: 'lectura',
    titulo: 'Lectura',
    icono: 'Aa',
    descripcion: 'Juega con letras, sílabas y palabras cortas.',
    niveles: [
      {
        titulo: 'Fácil',
        descripcion: 'Letras y sílabas.',
        preguntas: [
          { texto: '¿Con qué letra empieza «luna»?', opciones: ['M', 'L', 'S'], correcta: 1 },
          { texto: 'Completa la palabra «ca__» para formar «casa».', opciones: ['sa', 'ma', 'pa'], correcta: 0 },
          { texto: '¿Con qué vocal empieza «oso»?', opciones: ['A', 'U', 'O'], correcta: 2 },
          { texto: '¿Con qué letra termina «sol»?', opciones: ['L', 'S', 'O'], correcta: 0 },
          { texto: 'Une «pa» y «to». ¿Qué palabra sale?', opciones: ['Pala', 'Pato', 'Pelo'], correcta: 1 },
          { texto: '¿Qué palabra empieza por «ma»?', opciones: ['Taza', 'Rana', 'Mano'], correcta: 2 },
        ],
      },
      {
        titulo: 'Medio',
        descripcion: 'Palabras, rimas y frases cortas.',
        preguntas: [
          { texto: '¿Qué palabra tiene dos sílabas?', opciones: ['Sol', 'Mariposa', 'Gato'], correcta: 2 },
          { texto: '¿Qué palabra rima con «ratón»?', opciones: ['Mesa', 'Botón', 'Nube'], correcta: 1 },
          { texto: 'Ana tiene un perro. ¿Qué animal tiene Ana?', opciones: ['Un perro', 'Un pato', 'Un gato'], correcta: 0 },
          { texto: '¿Cuántas sílabas tiene «pelota»?', opciones: ['2', '4', '3'], correcta: 2 },
          { texto: '¿Qué palabra rima con «gato»?', opciones: ['Luna', 'Pato', 'Queso'], correcta: 1 },
          { texto: 'Leo bebe agua. ¿Qué bebe Leo?', opciones: ['Agua', 'Leche', 'Zumo'], correcta: 0 },
        ],
      },
      {
        titulo: 'Reto',
        descripcion: 'Entiende historias de dos frases.',
        preguntas: [
          { texto: 'Eva abrió la puerta. Su gato salió al patio. ¿Quién salió al patio?', opciones: ['Eva', 'El gato', 'El perro'], correcta: 1 },
          { texto: 'Pablo puso el lápiz en la mochila. Luego cerró la mochila. ¿Dónde quedó el lápiz?', opciones: ['En la mochila', 'En el suelo', 'En la mesa'], correcta: 0 },
          { texto: 'Sara vio una nube negra. Cogió el paraguas antes de salir. ¿Por qué cogió el paraguas?', opciones: ['Para jugar al sol', 'Para tapar su mochila', 'Porque podía llover'], correcta: 2 },
          { texto: 'Mía regó la planta. Después llenó la regadera. ¿Qué hizo primero?', opciones: ['Salió al patio', 'Regó la planta', 'Llenó la regadera'], correcta: 1 },
          { texto: 'Nico leyó un cuento de un dragón. Al terminar, se lo prestó a Lola. ¿Quién tiene ahora el cuento?', opciones: ['El dragón', 'Nico', 'Lola'], correcta: 2 },
          { texto: 'Julia oyó el timbre. Fue a abrir y vio a su abuelo. ¿Quién estaba en la puerta?', opciones: ['Su abuelo', 'Su maestra', 'Su hermana'], correcta: 0 },
        ],
      },
    ],
  },
  {
    id: 'matematicas',
    titulo: 'Matemáticas',
    icono: '1·2·3',
    descripcion: 'Cuenta, suma y juega con los números.',
    niveles: [
      {
        titulo: 'Fácil',
        descripcion: 'Cuenta y ordena números hasta 10.',
        preguntas: [
          { texto: '¿Qué número viene después del 6?', opciones: ['5', '7', '8'], correcta: 1 },
          { texto: '¿Cuál es el número más grande?', opciones: ['4', '2', '9'], correcta: 2 },
          { texto: '¿Qué número falta? 1, 2, __, 4', opciones: ['5', '0', '3'], correcta: 2 },
          { texto: '¿Qué número va justo antes del 5?', opciones: ['4', '6', '3'], correcta: 0 },
          { texto: 'Cuenta los puntos: ● ● ● ● ●', opciones: ['4', '5', '6'], correcta: 1 },
          { texto: '¿Cuál es el número más pequeño?', opciones: ['3', '6', '10'], correcta: 0 },
        ],
      },
      {
        titulo: 'Medio',
        descripcion: 'Suma y resta hasta 10.',
        preguntas: [
          { texto: 'Tienes 3 manzanas y te dan 2 más. ¿Cuántas tienes?', opciones: ['5', '4', '6'], correcta: 0 },
          { texto: 'Hay 6 globos y se va 1. ¿Cuántos quedan?', opciones: ['7', '5', '3'], correcta: 1 },
          { texto: '¿Cuánto es 4 + 4?', opciones: ['6', '9', '8'], correcta: 2 },
          { texto: '¿Cuánto es 9 − 3?', opciones: ['6', '5', '7'], correcta: 0 },
          { texto: 'Hay 2 patos en el agua y 5 fuera. ¿Cuántos hay en total?', opciones: ['6', '7', '8'], correcta: 1 },
          { texto: 'Tienes 10 pegatinas y regalas 4. ¿Cuántas te quedan?', opciones: ['5', '7', '6'], correcta: 2 },
        ],
      },
      {
        titulo: 'Reto',
        descripcion: 'Resuelve problemas con números hasta 20.',
        preguntas: [
          { texto: 'Tienes 12 fichas y te dan 3 más. ¿Cuántas tienes ahora?', opciones: ['14', '16', '15'], correcta: 2 },
          { texto: 'Hay 16 lápices en un bote. Sacas 4. ¿Cuántos quedan?', opciones: ['12', '13', '11'], correcta: 0 },
          { texto: 'Tienes 8 cromos. ¿Cuántos te faltan para tener 10?', opciones: ['3', '2', '4'], correcta: 1 },
          { texto: 'En la cesta hay 9 peras y 6 manzanas. ¿Cuántas frutas hay en total?', opciones: ['15', '16', '14'], correcta: 0 },
          { texto: 'En un autobús hay 13 personas. Bajan 5 y suben 2. ¿Cuántas quedan?', opciones: ['8', '11', '10'], correcta: 2 },
          { texto: '¿Qué número falta para completar 20? 17 + __ = 20', opciones: ['4', '3', '2'], correcta: 1 },
        ],
      },
    ],
  },
  {
    id: 'logica',
    titulo: 'Lógica',
    icono: '◆',
    descripcion: 'Descubre patrones y resuelve acertijos.',
    niveles: [
      {
        titulo: 'Fácil',
        descripcion: 'Agrupa objetos y completa patrones sencillos.',
        preguntas: [
          { texto: 'Sigue el patrón: sol, luna, sol, luna…', opciones: ['Luna', 'Estrella', 'Sol'], correcta: 2 },
          { texto: '¿Cuál de estos animales puede volar?', opciones: ['Paloma', 'Perro', 'Gato'], correcta: 0 },
          { texto: '¿Qué objeto usarías para dibujar?', opciones: ['Zapato', 'Lápiz', 'Vaso'], correcta: 1 },
          { texto: '¿Cuál de estas cosas no es una fruta?', opciones: ['Pera', 'Plátano', 'Silla'], correcta: 2 },
          { texto: '¿Qué objeto va con el calcetín?', opciones: ['Zapato', 'Cuchara', 'Libro'], correcta: 0 },
          { texto: 'Sigue el patrón: círculo, cuadrado, círculo, cuadrado…', opciones: ['Triángulo', 'Círculo', 'Cuadrado'], correcta: 1 },
        ],
      },
      {
        titulo: 'Medio',
        descripcion: 'Descubre reglas y ordena los pasos.',
        preguntas: [
          { texto: 'Si cuentas de dos en dos, ¿qué viene después? 2, 4, 6…', opciones: ['8', '7', '9'], correcta: 0 },
          { texto: 'Sigue el patrón: rojo, rojo, azul, rojo, rojo, azul…', opciones: ['Azul', 'Verde', 'Rojo'], correcta: 2 },
          { texto: 'Para ponerte los zapatos, ¿qué va primero?', opciones: ['Atar los cordones', 'Ponerte los calcetines', 'Quitarte los calcetines'], correcta: 1 },
          { texto: '¿Qué tienen en común una silla y un banco?', opciones: ['Sirven para sentarse', 'Sirven para cortar', 'Sirven para beber'], correcta: 0 },
          { texto: 'Sigue el patrón: pequeño, mediano, grande, pequeño, mediano…', opciones: ['Pequeño', 'Mediano', 'Grande'], correcta: 2 },
          { texto: 'Una caja es más alta que un vaso. Un armario es más alto que la caja. ¿Qué es más alto que los otros dos?', opciones: ['El vaso', 'El armario', 'La caja'], correcta: 1 },
        ],
      },
      {
        titulo: 'Reto',
        descripcion: 'Combina dos pistas para encontrar la respuesta.',
        preguntas: [
          { texto: 'En la fila, Ana va delante de Bruno y Bruno va delante de Carla. ¿Quién va en medio?', opciones: ['Carla', 'Ana', 'Bruno'], correcta: 2 },
          { texto: 'Buscas una figura con tres lados que sea azul. ¿Cuál eliges?', opciones: ['Triángulo azul', 'Triángulo rojo', 'Cuadrado azul'], correcta: 0 },
          { texto: 'La pelota está encima de la caja. La caja está encima de la alfombra. ¿Qué está más abajo de los tres?', opciones: ['La pelota', 'La alfombra', 'La caja'], correcta: 1 },
          { texto: 'Te disfrazas con un sombrero y una capa. El sombrero es rojo y las dos prendas tienen el mismo color. ¿Cómo es la capa?', opciones: ['Azul', 'Verde', 'Roja'], correcta: 2 },
          { texto: 'Hay tres cajas: una roja, una azul y una verde. El juguete no está en la roja ni en la verde. ¿Dónde está?', opciones: ['En la roja', 'En la azul', 'En la verde'], correcta: 1 },
          { texto: 'Hay que poner la mesa antes de comer y recogerla después. ¿En qué orden lo haces?', opciones: ['Poner, comer, recoger', 'Comer, recoger, poner', 'Recoger, poner, comer'], correcta: 0 },
        ],
      },
    ],
  },
];
