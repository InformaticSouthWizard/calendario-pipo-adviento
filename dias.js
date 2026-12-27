const CONTENIDO_DIAS = {
    1: {
        icono: "🎄",
        titulo: "Hola amor!! Quería que arranquemos nuestro diciembre de una manera distinta e innovadora",
        tipo: "texto",
        mensaje: `Bienvenida a nuestro propio pipo-calendario de adviento. ✨<br><br>
        Quise intentar armar este lugar especial para acompañarte todos los días hasta Navidad. Empezando hoy hasta el 25 de diciembre, cada día se va a desbloquear una sorpresa distinta: desde recuerdos, cupones intercambiables, algún que otro juego y detalles pensados para vos.<br><br>
        Espero que te guste, lo disfrutes y te diviertas ❤️`
    },
   2: {
        icono: "🎶",
        titulo: "Una canción para vos",
        tipo: "texto",
        mensaje: `Ahora cada vez que escucho este teme, pienso en vos y en nosotros. Cuando tengas un momento, escuchalo y cerrá los ojos ❤️`,
        link: "https://www.youtube.com/watch?v=wkSjA-FkmsY&list=RDwkSjA-FkmsY&start_radio=1",
        textoLink: "Escuchar 'Those Eyes' - New West 🎧"
    },
    3: {
        icono: "🧠",
        titulo: "Pipo-Trivia Oficial",
        tipo: "trivia",
        intro: "A ver qué tan afilada tenés la memoria hoy chinchu, NIVEL DEMONIACO",
        preguntas: [
            {
                pregunta: "¿Qué día nos pusimos de novios?",
                opciones: ["El 14", "El 22", "El 28"],
                correcta: 1 // Índice 1 corresponde a "El 22" (se cuenta desde 0)
            },
            {
                pregunta: "¿Cuál es el cargo que tienen Pipo 1 y Pipo 2 en las fuerzas de la ley y el orden?",
                opciones: ["Comisarios Pipo 1 y Pipo 2", "Detectives Pipo 1 y Pipo 2", "Suboficial Pipo 1 y Pipo 2"],
                correcta: 2 // Índice 2 corresponde a "Suboficial Pipo 1 y Pipo 2"
            },
            {
                pregunta: "¿Cómo se llama el nieto de Darth Vader?",
                opciones: ["Kylo Ren", "Luke Skywalker", "Obi-Wan Kenobi"],
                correcta: 0 // Índice 0 corresponde a "Kylo Ren"
            }
        ]
    },
    4: {
        icono: "🍽️",
        titulo: "Vale por un Pipo-Sheff",
        tipo: "cupon",
        tituloCupon: "VALE POR ELECCIÓN DE CENA",
        mensaje: "Felicitaciones suboficial pipo 2!! Te ganaste tu propia comida a elección cocinada por el magnífico, talentoso y extremadamente famoso PIPO SHEF.  Podés pedirle que te cocine cualquier plato que vos quieras y él va a intentar organizarlo y cumplir tus expectativas!"
    },
    5: {
        icono: "📸",
        titulo: "Un recuerdo nuestro",
        tipo: "texto",
        mensaje: "Hermoso día, muy divertido, explotando nuestra habilidad artística (yo gané we)",
        imagen: "img/nosotros.png"
    },
    6: {
        icono: "🪙",
        titulo: "Tarjeta Raspadita!!",
        tipo: "raspadita",
        premio: "¡GANASTE! Elegís qué juego cooperativo jugamos hoy, que gaymers"
    },
    7: {
        icono: "🔮",
        titulo: "las adivinanzas del gran pipo-oráculo...",
        tipo: "texto",
        mensaje: `Pista oficial para cuando estés de vuelta por estos pagos:<br><br>
        Lleva avena, ralladura de naranja, manzana y salen recién horneadas... 🍪✨<br><br>
        Cuando llegues te espera una bandeja entera hecha por el Pipo Shef.`
    },
    8: {
        icono: "🎄",
        titulo: "Operación Arbolito",
        tipo: "arbol",
        intro: "Hola miamor, hoy es 8 de diciembre y creo que llegó el momento de armar nuestro primer pipo-arbolito. Ordená las piezas en orden desde la base hasta la estrella:",
        mensajeFinal: "WAAA pero que genia mi amorcito, quedó genial!!! 🎄✨ Oficialmente inauguramos la temporada navideña juntos. Te amo muchísimo ❤️"
    }, 
    9: {
        icono: "🥖",
        titulo: "Vale Merienda Playera",
        tipo: "cupon",
        tituloCupon: "VALE POR MERIENDA",
        mensaje: "Válido por una merienda en playa con unos teres o mates más unos cubanitos de esos que no son sanos jojo"
    },    
    10: { 
        icono: "🕺💃", 
        titulo: "Dance dance pipo dance", 
        tipo: "baile", 
        mensaje: "Creo que es momento que hablemos del elefante en la habitación y finalmente elijamos una coreo para aprendernos los dos, elijamos juntos!! (pipo tené en cuenta mis dos operaciones de rodilla porfabo te lo pido" 
    },
    11: {
        icono: "🎡",
        titulo: "Ruleta Oficial de Citas",
        tipo: "ruleta",
        intro: "Girá la ruleta para definir cuál va a ser nuestra próxima cita:",
        opciones: [
            "Escape Room",
            "Peli y Helado",
            "Mate en la costa",
            "mate en el rio",
            "Cena",
            "Juegos de mesa",
            "Comodín tuyo",
            "cine",
            "tarde de manualidades",
            "paseo romántico"
        ]
    },    
    12: {
        icono: "📸",
        titulo: "Cringe o Aestethic?",
        tipo: "texto",
        mensaje: `busquemos juntos, guardemos y luego intentemos recrear algunas fotos graciosas, o fotos que en otras épocas hubieran sido EPICAS pero que ahora las miramos y son msmsms`
    },    
    13: {
        icono: "🕵️",
        titulo: "Expediente Secreto",
        tipo: "texto",
        mensaje: "Aviso CONFIDENCIAL Y CLASIFICADO para oficial y suboficial Pipo 1 y Pipo 2: es de caracter urgente que resuelvan este enigma antes que la sociedad colapse, contamos con ustedes. 🔐"
    },    
    14: {
        icono: "🏎️",
        titulo: "Box Box",
        tipo: "cupon",
        tituloCupon: "TELEMETRÍA OFICIAL: FASTEST LAP",
        mensaje: "Radio de equipo para Suboficial Pipo 2: 'Gran vuelta amor, ahora entramos a boxes para reacomodar todo y que descanses un poco'. Entrás a boxes con cambio de neumáticos blandos en 1.8 segundos. Válido por un masaje de espalda/hombros + musica relax de fondo. 🏁❤️"
    },    
    15: {
        icono: "💅",
        titulo: "Operación: sostén a mi poodle?",
        tipo: "texto",
        mensaje: `¡Ay, por favor! Una vez que vas con un Pipo... nunca vuelves atrás. 💁‍♀️✨<br><br>
        Hoy se desbloquea el espíritu de Brittany y Tiffany Wilson: queda oficialmente decretado que la próxima vez que salgamos a comer o tomar algo, <b>yo invito la ronda</b> (y si suena <i>A Thousand Miles</i> de fondo, estamos obligados a cantarla a todo volumen). 🎶🚗`
    },    
    16: {
        icono: "🃏",
        titulo: "Pipo-Memo Test",
        tipo: "memotest",
        intro: "A ver esa memoria de Suboficial, tiene que estar siempre afilada... Encontrá todos los pares para desbloquear tu recompensa:",
        pares: ["🎄", "🎅", "⛄", "🦌", "🎁", "⭐"],
        mensajeFinal: "¡Excelente trabajo Suboficial Pipo 2! Te ganaste unos besotes así con lengua hasta la campanita y todo ajá ajá"
    },  
    17: {
        icono: "⚔️",
        titulo: "Transmisión URGENTE del gran Consejo Jedi",
        tipo: "cupon",
        tituloCupon: "DECRETO OFICIAL DE LA FUERZA",
        mensaje: "Aparece el Maestro Yoda y dice (leer con su voz): 'mmm fuerte la Fuerza en Suboficial Pipo 2 es. Un helado de sus gustos favoritos invitarle el webonazo de su novio debe'. Válido en cualquier momento sin fecha de vencimiento."
    },
    18: {
        icono: "🏜️",
        titulo: "Profecía de Arrakis",
        tipo: "raspadita",
        premio: "¡LISAN AL-GAIB! Ganaste una salida EXCLUSIVA a ver la que probablemente sea la mejor película del siglo, a disfrutar, como está escrito... 🪱🍿"
    },    
    19: 
{
        icono: "🦸",
        titulo: "I AM DOOM",
        tipo: "trivia",
        intro: "Hola amor, vamos a hacer una trivia para ver que tan fresca estás para que vayamos a ver avengers doomsday, si aprobás puede que haya premio",
        preguntas: [
            {
                pregunta: "¿Cuál es la frase icónica de Tony Stark para su hija en Endgame?",
                opciones: ["Te amo 3000", "Vengadores, reunidos ", "Hija, yo soy Iron Man"],
                correcta: 0
            },
            {
                pregunta: "En la película de Shang Chi, cuántos anillos usa el personaje principal para derrotar a su padre??",
                opciones: ["4", "6", "10", "8"],
                correcta: 2
            },
            {
                pregunta: "En las pelis de Spiderman de tom holland, cómo es el nombre del personaje de Zendaya MJ?",
                opciones: ["EME JOTA", "Mary Jane", "Michael Jones", "Michael Jackson"],
                correcta: 1
            }
        ]
    },    
    20: {
        icono: "📸",
        titulo: "Archivo Decodificado",
        tipo: "texto",
        mensaje: "De mis fotos favoritas de este año. No falta nada para que vengas, disfrutemos el verano juntos y nos saquemos muchas fotos más mi vida.",
        imagen: "img/pipo.png"

    },
    21: { icono: "✨", 
        titulo: "JOJOO CITA CEROOO", 
        tipo: "saludo", 
        mensaje: "FELIZ CUMPLE MES DE LA CITA CERO MIAMOOOOR, me parece que podemos aprovechar este día, esta fecha y este calendario para REVIVIR el día de nuestro primer beso, y contar por décimo séptima vez como es que yo me puse los pantalones y dí el primer paso ajá ajá" 
    },
    22: {
        icono: "❤️",
        titulo: "Feliz Mesiversario, chinchuuuuu",
        tipo: "texto",
        mensaje: `OTRO 22 LETS GOOOO! Un mes más sumando historias, risas, partidas juntos y aguantando la distancia (que por fín finalizó) como unos campeones.<br><br>
        Gracias por ser mi compañera en todo, quien me escucha y entiende, me mima y me demuestra que me ama todos los días, brindo por muchos muchísimos más 22 a tu lado cielito. Te amo muchísimo. `
    },    
23: {
        icono: "🎡",
        titulo: "Ruleta de Maratón",
        tipo: "ruleta",
        intro: "Para ir entrando en clima de fiestas, girá la ruleta para ver qué maratón o plan hacemos primero:",
        opciones: [
            "revisar opciones en ds para hacer ruleta"
        ]
    },    
    24: { icono: "🥂", 
        titulo: "Nochebuena: pista clasificada", 
        tipo: "texto", 
        mensaje: "Hola pipo, hoy es noche buena, me parece una gran idea aprvechar este día para dejarte una pequeña pista de qué puede ser tu regalo de navidad!! Pista: dos cosas fueron fabricadas en secreto, una relacionada con los recuerdos y la otra con una noche estrellada" },
    25: {
        icono: "🎅",
        titulo: "FELIZ NAVIDAD MI AMOR",
        tipo: "texto",
        mensaje: "Hola cielito, seguro estamos leyendo este mensaje juntos, sentados abrazados, después de habernos saludado en persona y habernos dicho lo mucho que nos amamos, sos el regalo más grande que me dió la vida, te amo hoy mañana y siempre, el amor de mis vidas, espero te haya gustado tus regalos miamor te mereces todo y más.",
        link: "https://www.youtube.com/watch?v=GTWqwSNQCcg&list=RDGTWqwSNQCcg&start_radio=1&pp=ygUlY2l0eSBvZiBzdGFycyByeWFuIGdvc2xpbmcgZW1tYSBzdG9uZaAHAQ%3D%3D",
        textoLink: " 'City of Stars' - LaLaLand 🎧"
    },
    26: {
        icono: "😴",
        titulo: "sale pijamada??",
        tipo: "cupon",
        tituloCupon: "PASE DE FIACA ABSOLUTA",
        mensaje: "Válido para organizar y por fin pasar una buena noche de descanso juntos. El cuerpo lo pide. Código de vestimenta: sin"
    },
    27: {
        icono: "🃏",
        titulo: "Memo Test: Resumen de nuestro 2026",
        tipo: "memotest",
        intro: "Último Memo Test del año. Encontrá los pares que resumen nuestro 2026 (antes de arrancar el 2027 juntos):",
        pares: ["🏎️", "⚔️", "🪱", "🍪", "🎲", "❤️"],
        mensajeFinal: "🏆 Ganaste el derecho oficial a elegir el sabor del próximo helado o postre que compartamos."
    },
    28: {
        icono: "🤡",
        titulo: "OBEDENCIA ABSOLUTA",
        tipo: "raspadita",
        premio: "Hoy te ganaste que Pipo 1 te tenga que obedecer en un pedido cualquiera, soy tu esclavo...pisame...escupime...pateame en el piso porfaaaa"
    },
    29: {
        icono: "🎡",
        titulo: "Ruleta de Último Plan del Año",
        tipo: "ruleta",
        intro: "Se nos está terminando el 2026. Girá la ruleta para definir el plan oficial para despedir el año a lo grande:",
        opciones: [
            "Helado al atardecer",
            "Tarde de juegos",
            "Peli + pochoclos",
            "Mates y fotos",
            "Cena rica afuera",
            "A emborracharnos",
            "elección comodín"
        ]
    },
    30: {
        icono: "⏳",
        titulo: "Cápsula del Tiempo 2027",
        tipo: "texto",
        mensaje: `Antes de que termine el año, hagamos un trato oficial entre Pipo 1 y Pipo 2:<br><br>
        Hoy cada uno piensa <b>1 objetivo personal</b>, <b>1 viaje o salida que queramos hacer</b>, <b>1 juego/peli pendiente</b> y 1 objetivo en pareja para el 2027.<br><br>
        Cuando nos veamos, los anotamos en el cuaderno y charlamos`
    },
    31: {
        icono: "🥂",
        titulo: "PIPO FELIZ AÑO NUEVOOO",
        tipo: "texto",
        mensaje: `Llegamos al último día de esta aventura que fue el calendario adviento. <br><br>
        Gracias por haber jugado, reído y abierto cada día de este Pipo-Calendario durante todo diciembre mi amor, espero te haya gustado y entretenido. Gracias por este 2026: por tu inmensa paciencia, compañía, llamadas hasta tarde y por ser mi persona favorita en el mundo mundial y el multiverso .<br><br>
        Que este 2027 nos encuentre con menos distancia, más abrazos, más besos, más amor, cariño y risas, metas cumplidas y muchísimas aventuras juntos.<br><br>
        Feliz Año Nuevo chinchu, te amo hasta el infinito.`
    }
};




