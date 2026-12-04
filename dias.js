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
        icono: "❄️",
        titulo: "Pista navideña...",
        tipo: "texto",
        mensaje: "Acá podemos poner una adivinanza o pista sobre un regalo o plan para cuando nos veamos."
    },
    8: { icono: "🍪", titulo: "Día 8", tipo: "texto", mensaje: "Contenido pendiente..." },
    9: { icono: "🧦", titulo: "Día 9", tipo: "texto", mensaje: "Contenido pendiente..." },
    10: { icono: "⭐", titulo: "Día 10", tipo: "texto", mensaje: "Contenido pendiente..." },
    11: { icono: "🎶", titulo: "Día 11", tipo: "texto", mensaje: "Contenido pendiente..." },
    12: { icono: "🧣", titulo: "Día 12", tipo: "texto", mensaje: "Contenido pendiente..." },
    13: { icono: "🎄", titulo: "Día 13", tipo: "texto", mensaje: "Contenido pendiente..." },
    14: { icono: "🍫", titulo: "Día 14", tipo: "texto", mensaje: "Contenido pendiente..." },
    15: { icono: "✨", titulo: "Día 15", tipo: "texto", mensaje: "Contenido pendiente..." },
    16: { icono: "⛄", titulo: "Día 16", tipo: "texto", mensaje: "Contenido pendiente..." },
    17: { icono: "🎁", titulo: "Día 17", tipo: "texto", mensaje: "Contenido pendiente..." },
    18: { icono: "🦌", titulo: "Día 18", tipo: "texto", mensaje: "Contenido pendiente..." },
    19: { icono: "🔔", titulo: "Día 19", tipo: "texto", mensaje: "Contenido pendiente..." },
    20: { icono: "❄️", titulo: "Día 20", tipo: "texto", mensaje: "Contenido pendiente..." },
    21: { icono: "🕯️", titulo: "Día 21", tipo: "texto", mensaje: "Contenido pendiente..." },
    22: { icono: "🍪", titulo: "Día 22", tipo: "texto", mensaje: "Contenido pendiente..." },
    23: { icono: "⭐", titulo: "Día 23", tipo: "texto", mensaje: "Contenido pendiente..." },
    24: { icono: "🥂", titulo: "Nochebuena", tipo: "texto", mensaje: "Contenido pendiente para Nochebuena..." },
    25: {
        icono: "🎅",
        titulo: "¡Feliz Navidad, mi amor!",
        tipo: "texto",
        mensaje: "Acá va la gran sorpresa final del 25 de diciembre. 🎄❤️"
    }
};