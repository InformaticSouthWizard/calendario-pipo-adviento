document.addEventListener("DOMContentLoaded", () => {
    const grilla = document.getElementById("grilla-calendario");
    const modal = document.getElementById("modal");
    const btnCerrar = document.getElementById("cerrar-modal");
    const toast = document.getElementById("toast-bloqueado");

    const urlParams = new URLSearchParams(window.location.search);
    const modoDebug = urlParams.get("debug") === "true";
    if (modoDebug) {
        document.getElementById("banner-debug").classList.remove("oculto");
    }

    const hoy = new Date();
    const mesActual = hoy.getMonth();
    const diaActual = hoy.getDate();

    let puertasAbiertas = JSON.parse(localStorage.getItem("adviento_abiertas")) || [];

    function estaDesbloqueado(numeroDia) {
        if (modoDebug) return true;
        if (mesActual === 11 && diaActual >= numeroDia) return true;
        return false;
    }

    for (let i = 1; i <= 25; i++) {
        const datos = CONTENIDO_DIAS[i] || { icono: "🎁", titulo: `Día ${i}`, tipo: "texto", mensaje: "" };
        const puerta = document.createElement("div");
        puerta.classList.add("puerta");

        if (i === 25) puerta.classList.add("dia-25");
        if (puertasAbiertas.includes(i)) puerta.classList.add("abierta");
        if (!estaDesbloqueado(i)) puerta.classList.add("bloqueada");

        puerta.innerHTML = `
            <span class="numero">${i}</span>
            <span class="icono-puerta">${estaDesbloqueado(i) ? datos.icono : "🔒"}</span>
        `;

        puerta.addEventListener("click", () => {
            if (estaDesbloqueado(i)) {
                abrirDia(i, puerta);
            } else {
                mostrarAvisoBloqueado(i);
            }
        });

        grilla.appendChild(puerta);
    }

    function abrirDia(numeroDia, elementoPuerta) {
        const datos = CONTENIDO_DIAS[numeroDia];
        document.getElementById("modal-icono").textContent = datos.icono;
        document.getElementById("modal-titulo").textContent = datos.titulo;

        const cuerpo = document.getElementById("modal-cuerpo");
        cuerpo.innerHTML = "";

        if (datos.tipo === "cupon") {
            cuerpo.innerHTML = `
                <div class="cupon">
                    <h3>🎟️ ${datos.tituloCupon || "VALE ESPECIAL"}</h3>
                    <p>${datos.mensaje}</p>
                </div>
            `;
        } else if (datos.tipo === "trivia") {
            renderizarTrivia(datos, cuerpo);
        } else if (datos.tipo === "raspadita") {
            renderizarRaspadita(datos, cuerpo);
        } else {
            cuerpo.innerHTML = `<p>${datos.mensaje}</p>`;
        }

        if (datos.imagen) {
            const img = document.createElement("img");
            img.src = datos.imagen;
            img.alt = datos.titulo;
            cuerpo.appendChild(img);
        }

        if (datos.link) {
            const btn = document.createElement("a");
            btn.href = datos.link;
            btn.target = "_blank";
            btn.classList.add("btn-accion");
            btn.textContent = datos.textoLink || "Abrir sorpresa ✨";
            cuerpo.appendChild(btn);
        }

        modal.classList.remove("oculto");

        if (!puertasAbiertas.includes(numeroDia)) {
            puertasAbiertas.push(numeroDia);
            localStorage.setItem("adviento_abiertas", JSON.stringify(puertasAbiertas));
            elementoPuerta.classList.add("abierta");
        }
    }

    // Lógica de Trivia
    function renderizarTrivia(datos, contenedor) {
        if (datos.intro) {
            const pIntro = document.createElement("p");
            pIntro.textContent = datos.intro;
            contenedor.appendChild(pIntro);
        }

        let respondidas = 0;
        let aciertos = 0;

        datos.preguntas.forEach((item, index) => {
            const bloque = document.createElement("div");
            bloque.classList.add("trivia-pregunta");
            bloque.innerHTML = `<p>${index + 1}. ${item.pregunta}</p>`;

            const opcionesDiv = document.createElement("div");
            opcionesDiv.classList.add("trivia-opciones");

            item.opciones.forEach((opcion, idxOpcion) => {
                const btn = document.createElement("button");
                btn.classList.add("btn-opcion");
                btn.textContent = opcion;

                btn.addEventListener("click", () => {
                    const todosLosBotones = opcionesDiv.querySelectorAll("button");
                    todosLosBotones.forEach(b => b.disabled = true);

                    if (idxOpcion === item.correcta) {
                        btn.classList.add("correcta");
                        aciertos++;
                    } else {
                        btn.classList.add("incorrecta");
                        todosLosBotones[item.correcta].classList.add("correcta");
                    }

                    respondidas++;
                    if (respondidas === datos.preguntas.length) {
                        const res = document.createElement("div");
                        res.classList.add("trivia-resultado");
                        res.textContent = `¡Completaste la trivia! Acertaste ${aciertos} de ${datos.preguntas.length} 🎉`;
                        contenedor.appendChild(res);
                    }
                });

                opcionesDiv.appendChild(btn);
            });

            bloque.appendChild(opcionesDiv);
            contenedor.appendChild(bloque);
        });
    }

    // Lógica de Raspadita
    function renderizarRaspadita(datos, contenedor) {
        const instruccion = document.createElement("p");
        instruccion.textContent = "Pasá el dedo o el mouse sobre la tarjeta plateada para descubrir tu premio:";
        contenedor.appendChild(instruccion);

        const wrapper = document.createElement("div");
        wrapper.classList.add("raspadita-container");

        const premioDiv = document.createElement("div");
        premioDiv.classList.add("raspadita-premio");
        premioDiv.innerHTML = `<span>🎉 ${datos.premio}</span>`;

        const canvas = document.createElement("canvas");
        canvas.id = "canvas-raspadita";
        canvas.width = 280;
        canvas.height = 150;

        wrapper.appendChild(premioDiv);
        wrapper.appendChild(canvas);
        contenedor.appendChild(wrapper);

        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#b8b8b8";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#555";
        ctx.font = "bold 18px Poppins, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✨ RASPÁ ACÁ ✨", canvas.width / 2, canvas.height / 2 + 6);

        let raspando = false;

        function raspar(x, y) {
            ctx.globalCompositeOperation = "destination-out";
            ctx.beginPath();
            ctx.arc(x, y, 22, 0, Math.PI * 2);
            ctx.fill();
        }

        function obtenerCoords(e) {
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return {
                x: clientX - rect.left,
                y: clientY - rect.top
            };
        }

        canvas.addEventListener("mousedown", () => raspando = true);
        canvas.addEventListener("mouseup", () => raspando = false);
        canvas.addEventListener("mousemove", (e) => {
            if (!raspando) return;
            const { x, y } = obtenerCoords(e);
            raspar(x, y);
        });

        canvas.addEventListener("touchstart", (e) => {
            raspando = true;
            const { x, y } = obtenerCoords(e);
            raspar(x, y);
        });
        canvas.addEventListener("touchend", () => raspando = false);
        canvas.addEventListener("touchmove", (e) => {
            e.preventDefault();
            if (!raspando) return;
            const { x, y } = obtenerCoords(e);
            raspar(x, y);
        });
    }

    let timeoutToast;
    function mostrarAvisoBloqueado(numeroDia) {
        toast.textContent = `🎅 ¡Todavía falta! Esta ventana se abre el ${numeroDia} de diciembre.`;
        toast.classList.remove("oculto");
        clearTimeout(timeoutToast);
        timeoutToast = setTimeout(() => {
            toast.classList.add("oculto");
        }, 3000);
    }

    btnCerrar.addEventListener("click", () => modal.classList.add("oculto"));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.add("oculto");
    });

    const nieveContainer = document.getElementById("nieve-container");
    for (let i = 0; i < 35; i++) {
        const copo = document.createElement("div");
        copo.classList.add("copo");
        copo.textContent = "❄";
        copo.style.left = `${Math.random() * 100}vw`;
        copo.style.fontSize = `${Math.random() * 12 + 8}px`;
        copo.style.animationDuration = `${Math.random() * 5 + 5}s`;
        copo.style.animationDelay = `${Math.random() * 5}s`;
        nieveContainer.appendChild(copo);
    }
});