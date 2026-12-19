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
          {
            texto: '¿Con qué letra empieza «luna»?', opciones: ['M', 'L', 'S'], correcta: 1,
            dibujo: '🌙', alternativa: 'Una luna', pista: 'Di «luna» despacio. Escucha el primer sonido.',
          },
          {
            texto: 'Completa la palabra «ca__» para formar «casa».', opciones: ['sa', 'ma', 'pa'], correcta: 0,
            dibujo: '🏠  CA · □', alternativa: 'Una casa. CA seguida de un espacio en blanco.',
            pista: 'Di «casa» con dos palmadas. ¿Qué dices en la segunda?',
          },
          {
            texto: '¿Con qué vocal empieza «oso»?', opciones: ['A', 'U', 'O'], correcta: 2,
            dibujo: '🐻', alternativa: 'Un oso', pista: 'Alarga el primer sonido de «oso».',
          },
          {
            texto: '¿Con qué letra termina «sol»?', opciones: ['L', 'S', 'O'], correcta: 0,
            dibujo: '☀️  S O □', alternativa: 'Un sol. S y O seguidas de un espacio en blanco.',
            pista: 'Di «sol» despacio. Fíjate en el sonido que oyes al final.',
          },
          {
            texto: 'Une «pa» y «to». ¿Qué palabra sale?', opciones: ['Pala', 'Pato', 'Pelo'], correcta: 1,
            dibujo: 'PA + TO', alternativa: 'La sílaba pa junto a la sílaba to',
            pista: 'Di «pa», luego «to». Ahora dilo todo seguido.',
          },
          {
            texto: '¿Qué palabra empieza por «ma»?', opciones: ['Taza', 'Rana', 'Mano'], correcta: 2,
            dibujo: '☕  🐸  ✋', alternativa: 'Una taza, una rana y una mano',
            pista: 'Nombra cada dibujo. Busca el que empieza con el sonido de «mamá».',
          },
          {
            texto: '¿Con qué letra empieza «taza»?', opciones: ['P', 'T', 'S'], correcta: 1,
            dibujo: '☕', alternativa: 'Una taza', pista: 'Di «taza» despacio y escucha el primer sonido.',
          },
          {
            texto: 'Une «so» y «pa». ¿Qué palabra sale?', opciones: ['Sapo', 'Sopa', 'Ropa'], correcta: 1,
            dibujo: 'SO + PA', alternativa: 'La sílaba so junto a la sílaba pa', pista: 'Di las dos sílabas por separado. Luego júntalas.',
          },
          {
            texto: '¿Con qué vocal empieza «uva»?', opciones: ['E', 'I', 'U'], correcta: 2,
            dibujo: '🍇', alternativa: 'Un racimo de uvas', pista: 'Alarga el primer sonido al decir «uva».',
          },
        ],
      },
      {
        titulo: 'Medio',
        descripcion: 'Palabras, rimas y frases cortas.',
        preguntas: [
          {
            texto: '¿Qué palabra tiene dos sílabas?', opciones: ['Sol', 'Mariposa', 'Gato'], correcta: 2,
            pista: 'Di cada palabra con palmadas. Busca la que necesita dos.',
          },
          {
            texto: '¿Qué palabra rima con «ratón»?', opciones: ['Mesa', 'Botón', 'Nube'], correcta: 1,
            pista: 'Di «ratón» y las opciones en voz alta. Compara los sonidos del final.',
          },
          {
            texto: 'Ana tiene un perro. ¿Qué animal tiene Ana?', opciones: ['Un perro', 'Un pato', 'Un gato'], correcta: 0,
            pista: 'Lee otra vez las dos últimas palabras de la primera frase.',
          },
          {
            texto: '¿Cuántas sílabas tiene «pelota»?', opciones: ['2', '4', '3'], correcta: 2,
            pista: 'Di «pelota» despacio. Da una palmada por cada trocito.',
          },
          {
            texto: '¿Qué palabra rima con «gato»?', opciones: ['Luna', 'Pato', 'Queso'], correcta: 1,
            pista: 'Escucha cómo acaba «gato» y busca el mismo final.',
          },
          {
            texto: 'Leo bebe agua. ¿Qué bebe Leo?', opciones: ['Agua', 'Leche', 'Zumo'], correcta: 0,
            pista: 'Busca la palabra que va después de «bebe».',
          },
          {
            texto: '¿Cuál de estas palabras tiene una sola sílaba?', opciones: ['Pan', 'Taza', 'Camino'], correcta: 0,
            pista: 'Di cada palabra con palmadas. Busca la que necesita una sola.',
          },
          {
            texto: '¿Qué palabra rima con «pato»?', opciones: ['Plato', 'Lago', 'Pala'], correcta: 0,
            pista: 'Lee solo el final de cada palabra. Busca el mismo sonido que en «pato».',
          },
          {
            texto: 'Iris lleva un libro rojo. ¿De qué color es el libro?', opciones: ['Azul', 'Amarillo', 'Rojo'], correcta: 2,
            pista: 'Mira la palabra que va después de «libro».',
          },
        ],
      },
      {
        titulo: 'Reto',
        descripcion: 'Entiende historias de dos frases.',
        preguntas: [
          {
            texto: 'Eva abrió la puerta. Su gato salió al patio. ¿Quién salió al patio?', opciones: ['Eva', 'El gato', 'El perro'], correcta: 1,
            pista: 'Busca «salió» en la segunda frase. ¿Quién aparece justo antes?',
          },
          {
            texto: 'Pablo puso el lápiz en la mochila. Luego cerró la mochila. ¿Dónde quedó el lápiz?', opciones: ['En la mochila', 'En el suelo', 'En la mesa'], correcta: 0,
            pista: 'Vuelve a la primera frase y busca el lugar que se nombra.',
          },
          {
            texto: 'Sara vio una nube negra. Cogió el paraguas antes de salir. ¿Por qué cogió el paraguas?', opciones: ['Para jugar al sol', 'Para tapar su mochila', 'Porque podía llover'], correcta: 2,
            dibujo: '☁️  ☔', alternativa: 'Una nube y un paraguas', pista: 'Piensa en el tiempo que anuncia una nube oscura. ¿Para qué sirve un paraguas?',
          },
          {
            texto: 'Mía regó la planta. Después llenó la regadera. ¿Qué hizo primero?', opciones: ['Salió al patio', 'Regó la planta', 'Llenó la regadera'], correcta: 1,
            pista: 'La palabra «después» señala lo que pasó más tarde. Mira la primera frase.',
          },
          {
            texto: 'Nico leyó un cuento de un dragón. Al terminar, se lo prestó a Lola. ¿Quién tiene ahora el cuento?', opciones: ['El dragón', 'Nico', 'Lola'], correcta: 2,
            pista: 'Busca a la persona que recibe el cuento en la segunda frase.',
          },
          {
            texto: 'Julia oyó el timbre. Fue a abrir y vio a su abuelo. ¿Quién estaba en la puerta?', opciones: ['Su abuelo', 'Su maestra', 'Su hermana'], correcta: 0,
            pista: 'Al abrir la puerta, Julia vio a alguien. Busca a esa persona al final.',
          },
          {
            texto: 'Alma miró por la ventana. Vio al perro dormir bajo el árbol. ¿Dónde dormía el perro?', opciones: ['Bajo el árbol', 'En la cama', 'Junto a la ventana'], correcta: 0,
            pista: 'Busca en la segunda frase el lugar donde duerme el perro.',
          },
          {
            texto: 'Marcos tenía frío. Se puso el abrigo y salió a jugar. ¿Por qué se puso el abrigo?', opciones: ['Porque tenía hambre', 'Porque tenía frío', 'Porque quería dormir'], correcta: 1,
            pista: 'Lee la primera frase. Te dice cómo se sentía Marcos.',
          },
          {
            texto: 'Lina guardó las ceras. Después llevó su dibujo a la cocina. ¿Qué llevó a la cocina?', opciones: ['Las ceras', 'El estuche', 'Su dibujo'], correcta: 2,
            pista: 'Busca en la segunda frase qué llevó Lina.',
          },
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
          {
            texto: '¿Qué número viene después del 6?', opciones: ['5', '7', '8'], correcta: 1,
            dibujo: '5 → 6 → □ → 8', alternativa: 'Cinco, seis, un espacio en blanco y ocho',
            pista: 'Empieza en el 6 y cuenta un paso hacia delante.',
          },
          {
            texto: '¿Cuál es el número más grande?', opciones: ['4', '2', '9'], correcta: 2,
            dibujo: '1 2 3 4 5 6 7 8 9 10', alternativa: 'Los números del uno al diez en orden',
            pista: 'Busca el 4, el 2 y el 9 en la fila. ¿Cuál está más a la derecha?',
          },
          {
            texto: '¿Qué número falta?', opciones: ['5', '0', '3'], correcta: 2,
            dibujo: '1 → 2 → □ → 4', alternativa: 'Uno, dos, un espacio en blanco y cuatro',
            pista: 'Cuenta en voz alta desde el 1. ¿Qué dices justo después del 2?',
          },
          {
            texto: '¿Qué número va justo antes del 5?', opciones: ['4', '6', '3'], correcta: 0,
            dibujo: '3 → □ → 5 → 6', alternativa: 'Tres, un espacio en blanco, cinco y seis',
            pista: 'Pon el dedo en el 5 y muévelo un paso hacia la izquierda.',
          },
          {
            texto: '¿Cuántos puntos ves?', opciones: ['4', '5', '6'], correcta: 1,
            dibujo: '● ● ● ● ●', alternativa: 'Punto, punto, punto, punto, punto',
            pista: 'Toca cada punto con el dedo mientras cuentas. Empieza por el de la izquierda.',
          },
          {
            texto: '¿Cuál es el número más pequeño?', opciones: ['3', '6', '10'], correcta: 0,
            dibujo: '1 2 3 4 5 6 7 8 9 10', alternativa: 'Los números del uno al diez en orden',
            pista: 'Busca el 3, el 6 y el 10 en la fila. ¿Cuál está más a la izquierda?',
          },
          {
            texto: '¿Cuántas flores hay?', opciones: ['5', '3', '4'], correcta: 2,
            dibujo: '🌼 🌼 🌼 🌼', alternativa: 'Flor, flor, flor y flor', pista: 'Señala las flores de una en una mientras cuentas.',
          },
          {
            texto: '¿Qué número viene después del 8?', opciones: ['9', '7', '10'], correcta: 0,
            dibujo: '7 → 8 → □ → 10', alternativa: 'Siete, ocho, un espacio en blanco y diez', pista: 'Cuenta hacia delante un paso desde el 8.',
          },
          {
            texto: '¿Qué número falta entre el 3 y el 5?', opciones: ['4', '2', '6'], correcta: 0,
            dibujo: '2 → 3 → □ → 5', alternativa: 'Dos, tres, un espacio en blanco y cinco', pista: 'Cuenta desde el 2. Di el número que va entre el 3 y el 5.',
          },
        ],
      },
      {
        titulo: 'Medio',
        descripcion: 'Suma y resta hasta 10.',
        preguntas: [
          {
            texto: 'Tienes 3 manzanas y te dan 2 más. ¿Cuántas tienes?', opciones: ['5', '4', '6'], correcta: 0,
            dibujo: '🍎🍎🍎 + 🍎🍎', alternativa: 'Tres manzanas y dos manzanas más', pista: 'Junta los dos grupos y cuenta todas las manzanas.',
          },
          {
            texto: 'Hay 6 globos y se va 1. ¿Cuántos quedan?', opciones: ['7', '5', '3'], correcta: 1,
            dibujo: '🎈🎈🎈 🎈🎈🎈', alternativa: 'Globo, globo, globo, globo, globo y globo', pista: 'Tapa un globo con el dedo. Cuenta los que aún ves.',
          },
          {
            texto: '¿Cuánto es 4 + 4?', opciones: ['6', '9', '8'], correcta: 2,
            dibujo: '4 + ● ● ● ●', alternativa: 'Cuatro más cuatro puntos', pista: 'Empieza en cuatro. Cuenta un número más por cada punto.',
          },
          {
            texto: '¿Cuánto es 9 − 3?', opciones: ['6', '5', '7'], correcta: 0,
            dibujo: '1 2 3 4 5 6 7 8 9', alternativa: 'Los números del uno al nueve en orden', pista: 'Empieza en el 9 y da tres saltos hacia la izquierda.',
          },
          {
            texto: 'Hay 2 patos en el agua y 5 fuera. ¿Cuántos hay en total?', opciones: ['6', '7', '8'], correcta: 1,
            dibujo: '🦆🦆 + 🦆🦆🦆🦆🦆', alternativa: 'Dos patos y cinco patos más', pista: 'Cuenta primero los de un grupo y sigue contando con los del otro.',
          },
          {
            texto: 'Tienes 10 pegatinas y regalas 4. ¿Cuántas te quedan?', opciones: ['5', '7', '6'], correcta: 2,
            dibujo: '★ ★ ★ ★ ★\n★ ★ ★ ★ ★', alternativa: 'Dos filas de cinco estrellas', pista: 'Tapa cuatro estrellas y cuenta las que todavía ves.',
          },
          {
            texto: 'Hay 4 coches y llegan 3 más. ¿Cuántos hay ahora?', opciones: ['6', '7', '8'], correcta: 1,
            dibujo: '4 + 🚗 🚗 🚗', alternativa: 'Cuatro coches y tres coches más', pista: 'Empieza en 4 y avanza un número por cada coche que llega.',
          },
          {
            texto: 'Tienes 8 galletas y comes 2. ¿Cuántas quedan?', opciones: ['5', '7', '6'], correcta: 2,
            dibujo: '🍪🍪🍪🍪\n🍪🍪🍪🍪', alternativa: 'Dos filas de cuatro galletas', pista: 'Tapa dos galletas con el dedo. Cuenta las que ves.',
          },
          {
            texto: '¿Cuánto es 2 + 6?', opciones: ['8', '7', '9'], correcta: 0,
            pista: 'Empieza por el número más grande. Cuenta dos pasos hacia delante.',
          },
        ],
      },
      {
        titulo: 'Reto',
        descripcion: 'Resuelve problemas con números hasta 20.',
        preguntas: [
          {
            texto: 'Tienes 12 fichas y te dan 3 más. ¿Cuántas tienes ahora?', opciones: ['14', '16', '15'], correcta: 2,
            dibujo: '12 + ● ● ●', alternativa: 'Doce fichas y tres puntos más', pista: 'Empieza en 12. Cuenta hacia delante un paso por cada punto.',
          },
          {
            texto: 'Hay 16 lápices en un bote. Sacas 4. ¿Cuántos quedan?', opciones: ['12', '13', '11'], correcta: 0,
            dibujo: '16 − ● ● ● ●', alternativa: 'Dieciséis menos cuatro puntos', pista: 'Empieza en 16 y cuenta cuatro pasos hacia atrás.',
          },
          {
            texto: 'Tienes 8 cromos. ¿Cuántos te faltan para tener 10?', opciones: ['3', '2', '4'], correcta: 1,
            dibujo: '7 → 8 → 9 → 10', alternativa: 'Siete, ocho, nueve y diez en orden', pista: 'Pon el dedo en el 8. Cuenta los saltos que das hasta el 10.',
          },
          {
            texto: 'En la cesta hay 9 peras y 6 manzanas. ¿Cuántas frutas hay en total?', opciones: ['15', '16', '14'], correcta: 0,
            dibujo: '9 🍐 + 6 🍎', alternativa: 'Nueve peras y seis manzanas', pista: 'Cuenta desde el 9 y avanza un número por cada manzana.',
          },
          {
            texto: 'En un autobús hay 13 personas. Bajan 5 y suben 2. ¿Cuántas quedan?', opciones: ['8', '11', '10'], correcta: 2,
            dibujo: '13 → −5 → +2', alternativa: 'Empieza con trece, resta cinco y suma dos', pista: 'Quita cinco del 13. Desde donde quedes, suma dos.',
          },
          {
            texto: '¿Qué número falta para completar 20? 17 + __ = 20', opciones: ['4', '3', '2'], correcta: 1,
            dibujo: '17 → 18 → 19 → 20', alternativa: 'Diecisiete, dieciocho, diecinueve y veinte en orden', pista: 'Empieza en 17. Cuenta cuántos saltos necesitas para llegar al 20.',
          },
          {
            texto: 'Tienes 14 canicas y pierdes 3. ¿Cuántas te quedan?', opciones: ['10', '11', '12'], correcta: 1,
            dibujo: '14 − ● ● ●', alternativa: 'Catorce menos tres puntos', pista: 'Da un paso hacia atrás desde el 14 por cada canica que pierdes.',
          },
          {
            texto: 'En una caja hay 7 pinceles y en otra hay 8. ¿Cuántos pinceles hay entre las dos?', opciones: ['16', '14', '15'], correcta: 2,
            pista: 'Empieza en el 8 y cuenta siete pasos más.',
          },
          {
            texto: 'Tienes 15 euros. ¿Cuántos te faltan para tener 20?', opciones: ['5', '4', '6'], correcta: 0,
            dibujo: '15 → 16 → 17 → 18 → 19 → 20', alternativa: 'Los números del quince al veinte en orden', pista: 'Cuenta los saltos entre el 15 y el 20, sin contar el número de salida.',
          },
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
          {
            texto: '¿Qué dibujo sigue en el patrón?', opciones: ['Luna', 'Estrella', 'Sol'], correcta: 2,
            dibujo: '☀️ 🌙 ☀️ 🌙 □', alternativa: 'Sol, luna, sol, luna y un espacio en blanco',
            pista: 'Lee los dibujos de dos en dos. Después de cada pareja empieza otra igual.',
          },
          {
            texto: '¿Cuál de estos animales puede volar?', opciones: ['Paloma', 'Perro', 'Gato'], correcta: 0,
            dibujo: '🕊️  🐕  🐈', alternativa: 'Una paloma, un perro y un gato',
            pista: 'Mira los tres animales. ¿Cuál tiene alas?',
          },
          {
            texto: '¿Qué objeto usarías para dibujar?', opciones: ['Zapato', 'Lápiz', 'Vaso'], correcta: 1,
            dibujo: '👟  ✏️  🥛', alternativa: 'Un zapato, un lápiz y un vaso',
            pista: 'Imagina que quieres hacer una raya en papel. ¿Qué cogerías?',
          },
          {
            texto: '¿Cuál de estas cosas no es una fruta?', opciones: ['Pera', 'Plátano', 'Silla'], correcta: 2,
            dibujo: '🍐  🍌  🪑', alternativa: 'Una pera, un plátano y una silla',
            pista: 'Busca los dos dibujos que podrías comer de merienda. ¿Cuál sobra?',
          },
          {
            texto: '¿Qué objeto va con el calcetín?', opciones: ['Zapato', 'Cuchara', 'Libro'], correcta: 0,
            dibujo: '🧦   →   👟 🥄 📕', alternativa: 'Un calcetín junto a un zapato, una cuchara y un libro',
            pista: 'Piensa qué te pones en el pie después del calcetín.',
          },
          {
            texto: '¿Qué figura sigue en el patrón?', opciones: ['Triángulo', 'Círculo', 'Cuadrado'], correcta: 1,
            dibujo: '● ■ ● ■ □', alternativa: 'Círculo, cuadrado, círculo, cuadrado y un espacio en blanco',
            pista: 'Empieza otra pareja igual a la primera.',
          },
          {
            texto: '¿Qué dibujo sigue en este patrón?', opciones: ['Manzana', 'Uvas', 'Plátano'], correcta: 2,
            dibujo: '🍌 🍎 🍌 🍎 □', alternativa: 'Plátano, manzana, plátano, manzana y un espacio en blanco', pista: 'Mira la primera pareja. Empieza otra pareja igual.',
          },
          {
            texto: '¿Qué animal vive en el agua?', opciones: ['Pez', 'Gato', 'Gallina'], correcta: 0,
            dibujo: '🐟 🐈 🐔', alternativa: 'Un pez, un gato y una gallina', pista: 'Mira cuál usa aletas para moverse.',
          },
          {
            texto: '¿Qué objeto puedes usar para escuchar música?', opciones: ['Sombrero', 'Auriculares', 'Cuchara'], correcta: 1,
            dibujo: '👒 🎧 🥄', alternativa: 'Un sombrero, unos auriculares y una cuchara', pista: 'Piensa qué objeto se coloca sobre las orejas.',
          },
        ],
      },
      {
        titulo: 'Medio',
        descripcion: 'Descubre reglas y ordena los pasos.',
        preguntas: [
          {
            texto: 'Si cuentas de dos en dos, ¿qué viene después? 2, 4, 6…', opciones: ['8', '7', '9'], correcta: 0,
            dibujo: '2 3 4 5 6 7 8 9', alternativa: 'Los números del dos al nueve en orden', pista: 'Desde el 6, avanza dos pasos en la fila.',
          },
          {
            texto: 'Sigue el patrón: rojo, rojo, azul, rojo, rojo, azul…', opciones: ['Azul', 'Verde', 'Rojo'], correcta: 2,
            dibujo: '🔴🔴🔵  🔴🔴🔵  □', alternativa: 'Rojo, rojo, azul, rojo, rojo, azul y un espacio en blanco', pista: 'Cada grupo tiene tres círculos. Empieza otro grupo igual.',
          },
          {
            texto: 'Para ponerte los zapatos, ¿qué va primero?', opciones: ['Atar los cordones', 'Ponerte los calcetines', 'Quitarte los calcetines'], correcta: 1,
            dibujo: '🦶  →  □  →  👟', alternativa: 'Un pie descalzo, un espacio en blanco y un zapato', pista: 'Imagina que tienes los pies descalzos. ¿Qué te pones antes del zapato?',
          },
          {
            texto: '¿Qué tienen en común una silla y un banco?', opciones: ['Sirven para sentarse', 'Sirven para cortar', 'Sirven para beber'], correcta: 0,
            pista: 'Imagina que estás cansado. ¿Qué puedes hacer en los dos?',
          },
          {
            texto: 'Sigue el patrón: pequeño, mediano, grande, pequeño, mediano…', opciones: ['Pequeño', 'Mediano', 'Grande'], correcta: 2,
            dibujo: '· • ●   · • □', alternativa: 'Pequeño, mediano, grande, pequeño, mediano y un espacio en blanco', pista: 'Fíjate en los tres tamaños del primer grupo. ¿Qué falta en el segundo?',
          },
          {
            texto: 'Una caja es más alta que un vaso. Un armario es más alto que la caja. ¿Qué es más alto que los otros dos?', opciones: ['El vaso', 'El armario', 'La caja'], correcta: 1,
            pista: 'Ordena los tres objetos del más bajo al más alto. ¿Cuál queda al final?',
          },
          {
            texto: 'Sigue el patrón: triángulo, círculo, círculo, triángulo, círculo, círculo…', opciones: ['Cuadrado', 'Triángulo', 'Círculo'], correcta: 1,
            dibujo: '▲ ● ●  ▲ ● ●  □', alternativa: 'Dos grupos de un triángulo y dos círculos, y un espacio en blanco', pista: 'Empieza otro grupo igual. ¿Qué figura iba al principio?',
          },
          {
            texto: '¿Qué tienen en común una manzana y una pera?', opciones: ['Son frutas', 'Son juguetes', 'Son muebles'], correcta: 0,
            dibujo: '🍎 🍐', alternativa: 'Una manzana y una pera', pista: 'Piensa en qué grupo las pondrías al ordenar la compra.',
          },
          {
            texto: '¿Qué haces primero para lavarte las manos?', opciones: ['Secarlas', 'Cerrar el grifo', 'Mojarlas'], correcta: 2,
            pista: 'Piensa en el paso que haces antes de usar el jabón.',
          },
        ],
      },
      {
        titulo: 'Reto',
        descripcion: 'Combina dos pistas para encontrar la respuesta.',
        preguntas: [
          {
            texto: 'En la fila, Ana va delante de Bruno y Bruno va delante de Carla. ¿Quién va en medio?', opciones: ['Carla', 'Ana', 'Bruno'], correcta: 2,
            dibujo: '□ → □ → □', alternativa: 'Tres espacios seguidos para ordenar a los niños', pista: 'Imagina tres lugares en fila. Coloca a Ana primero y a Carla detrás de Bruno.',
          },
          {
            texto: 'Buscas una figura con tres lados que sea azul. ¿Cuál eliges?', opciones: ['Triángulo azul', 'Triángulo rojo', 'Cuadrado azul'], correcta: 0,
            dibujo: '△  □', alternativa: 'Contornos de un triángulo y un cuadrado', pista: 'Primero cuenta lados. Después mira el color de las figuras que quedan.',
          },
          {
            texto: 'La pelota está encima de la caja. La caja está encima de la alfombra. ¿Qué está más abajo de los tres?', opciones: ['La pelota', 'La alfombra', 'La caja'], correcta: 1,
            pista: 'Imagínalos apilados. La caja está en medio. ¿Qué toca el suelo?',
          },
          {
            texto: 'Te disfrazas con un sombrero y una capa. El sombrero es rojo y las dos prendas tienen el mismo color. ¿Cómo es la capa?', opciones: ['Azul', 'Verde', 'Roja'], correcta: 2,
            pista: 'Busca el color del sombrero. Usa ese mismo color para la capa.',
          },
          {
            texto: 'Hay tres cajas: una roja, una azul y una verde. El juguete no está en la roja ni en la verde. ¿Dónde está?', opciones: ['En la roja', 'En la azul', 'En la verde'], correcta: 1,
            dibujo: '🟥   🟦   🟩', alternativa: 'Caja roja, caja azul y caja verde', pista: 'Tapa con el dedo las dos cajas que puedes descartar. ¿Cuál queda?',
          },
          {
            texto: 'Hay que poner la mesa antes de comer y recogerla después. ¿En qué orden lo haces?', opciones: ['Poner, comer, recoger', 'Comer, recoger, poner', 'Recoger, poner, comer'], correcta: 0,
            dibujo: '□  →  🍽️  →  □', alternativa: 'Un espacio en blanco, comer y otro espacio en blanco', pista: 'Pon «comer» en medio. Ahora busca qué va antes y qué va después.',
          },
          {
            texto: 'En la fila, Emma va detrás de Joel y delante de Mara. ¿Quién va primero?', opciones: ['Mara', 'Joel', 'Emma'], correcta: 1,
            dibujo: '□ → □ → □', alternativa: 'Tres espacios para ordenar a los niños', pista: 'Coloca a Emma en medio. ¿Quién estaba delante de ella?',
          },
          {
            texto: 'Buscas algo redondo y que se pueda comer. ¿Qué eliges?', opciones: ['Un balón', 'Una zanahoria', 'Una naranja'], correcta: 2,
            pista: 'Descarta lo que no se come. Mira la forma de lo que queda.',
          },
          {
            texto: 'Un vaso, un plato y una taza están en la mesa. El plato está entre el vaso y la taza. La taza está a la derecha. ¿Qué está a la izquierda?', opciones: ['El vaso', 'El plato', 'La taza'], correcta: 0,
            dibujo: '□  🍽️  ☕', alternativa: 'Un espacio a la izquierda, un plato en medio y una taza a la derecha', pista: 'Pon el plato en el centro y la taza a la derecha. ¿Qué objeto te queda por colocar?',
          },
        ],
      },
    ],
  },
];
