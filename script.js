document.addEventListener("DOMContentLoaded", function () {
    iniciarAnimacionesScroll();
    iniciarFrasesPortada();
    iniciarTabs();
    iniciarCarruselActividades();
    iniciarMiniRetos();
    iniciarAcordeonFAQ();
    iniciarTestAdopcion();
    iniciarFiltroCuidados();
    iniciarGeneradorMensaje();
    iniciarModalActividades();
});

/* ================= 1. ANIMACION AL HACER SCROLL ================= */
function iniciarAnimacionesScroll() {
    var elementos = document.querySelectorAll(".revelar");
    if (!elementos.length) return;

    var observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach(function (el) {
        observador.observe(el);
    });
}

/* ================= 2. FRASES ROTATIVAS EN PORTADA ================= */
function iniciarFrasesPortada() {
    var fraseEl = document.getElementById("frase-dinamica");
    if (!fraseEl) return;

    var frases = [
        "Un criollo no pide lujos: pide un lugar seguro y un corazón que lo elija.",
        "Cada segunda oportunidad empieza cuando decidimos mirar con empatía.",
        "Ayudar también es informarse: ¿seguro que los cuidas bien? Descúbrelo aquí abajo."
    ];

    var indice = 0;
    setInterval(function () {
        indice = (indice + 1) % frases.length;
        fraseEl.textContent = frases[indice];
    }, 4500);
}

/* ================= 3. PESTAÑAS INTERACTIVAS ================= */
function iniciarTabs() {
    var botones = document.querySelectorAll(".tab-btn");
    var paneles = document.querySelectorAll(".tab-panel");
    if (!botones.length) return;

    botones.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var destino = btn.getAttribute("data-tab");
            if (!destino) return;

            botones.forEach(function (b) { b.classList.remove("activo"); });
            paneles.forEach(function (p) { p.classList.remove("activo"); });

            btn.classList.add("activo");
            var panelObjetivo = document.getElementById(destino);
            if (panelObjetivo) panelObjetivo.classList.add("activo");
        });
    });
}

/* ================= 4. CARRUSEL INTERACTIVO (ACTIVIDADES) ================= */
function iniciarCarruselActividades() {
    var caja = document.getElementById("carrusel-actividades");
    if (!caja) return;

    var slides = [
        {
            etiqueta: "Adopción responsable",
            titulo: "Hogares que cambian historias",
            texto: "Promovemos adopciones conscientes para que cada animalito encuentre una familia comprometida con su cuidado diario, su salud y su cariño.",
            imagen: "slide-adopcion.jpg",
            accionTexto: "Ir a Adopta",
            accionHref: "adopta.html"
        },
        {
            etiqueta: "Rescate controlado",
            titulo: "Cuidar bien antes de sumar",
            texto: "Trabajamos con rescate controlado y apoyamos a rescatistas independientes, respetando nuestra capacidad real para dar atención digna.",
            imagen: "slide-rescate.jpg",
            accionTexto: "Ver información",
            accionHref: "info.html"
        },
        {
            etiqueta: "Acopio y venta con causa",
            titulo: "Pequeños gestos, gran respaldo",
            texto: "Impulsamos orientación, centro de acopio y ventas con causa para reunir apoyos que fortalecen la labor animal.",
            imagen: "slide-acopio.jpg",
            accionTexto: "Ver cómo apoyar",
            accionHref: "donaciones.html"
        },
        {
            etiqueta: "Salud preventiva",
            titulo: "Vacunas y desparasitaciones",
            texto: "La prevención salva vidas: promovemos vacunas y desparasitaciones como parte esencial del bienestar animal.",
            imagen: "slide-salud.jpg",
            accionTexto: "Hacer mini retos de cuidados",
            accionHref: "cuidados.html"
        }
    ];

    var actual = 0;
    var etiquetaEl = document.getElementById("slide-etiqueta");
    var tituloEl = document.getElementById("slide-titulo");
    var textoEl = document.getElementById("slide-texto");
    var imgEl = document.getElementById("slide-imagen");
    var enlaceEl = document.getElementById("slide-enlace");
    var contadorEl = document.getElementById("slide-contador");
    var puntosEl = document.getElementById("puntos-carrusel");
    var btnPrev = document.getElementById("btn-prev-slide");
    var btnNext = document.getElementById("btn-next-slide");

    function renderizarSlide() {
        var item = slides[actual];
        if (etiquetaEl) etiquetaEl.textContent = item.etiqueta;
        if (tituloEl) tituloEl.textContent = item.titulo;
        if (textoEl) textoEl.textContent = item.texto;
        if (contadorEl) contadorEl.textContent = "Tarjeta " + (actual + 1) + " de " + slides.length;
        if (enlaceEl) {
            enlaceEl.textContent = item.accionTexto;
            enlaceEl.setAttribute("href", item.accionHref);
        }
        if (imgEl) {
            imgEl.src = item.imagen;
            imgEl.onerror = function () {
                imgEl.src = "logo.jpeg";
            };
        }

        if (puntosEl) {
            puntosEl.innerHTML = "";
            slides.forEach(function (_, idx) {
                var p = document.createElement("button");
                p.className = idx === actual ? "punto activo" : "punto";
                p.setAttribute("aria-label", "Ir a tarjeta " + (idx + 1));
                p.addEventListener("click", function () {
                    actual = idx;
                    renderizarSlide();
                });
                puntosEl.appendChild(p);
            });
        }
    }

    if (btnPrev) {
        btnPrev.addEventListener("click", function () {
            actual = (actual - 1 + slides.length) % slides.length;
            renderizarSlide();
        });
    }

    if (btnNext) {
        btnNext.addEventListener("click", function () {
            actual = (actual + 1) % slides.length;
            renderizarSlide();
        });
    }

    renderizarSlide();
}

/* ================= 5. MINI RETOS INTERACTIVOS (CUIDADOS) ================= */
function iniciarMiniRetos() {
    var botones = document.querySelectorAll(".btn-reto-opcion");
    if (!botones.length) return;

    botones.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var retoId = btn.getAttribute("data-reto");
            var esCorrecto = btn.getAttribute("data-correcto") === "si";
            var mensaje = btn.getAttribute("data-mensaje");
            var cajaResp = document.getElementById(retoId);

            if (cajaResp) {
                cajaResp.style.display = "block";
                cajaResp.style.borderLeft = esCorrecto ? "5px solid #329fc0" : "5px solid #e83283";
                cajaResp.textContent = (esCorrecto ? "¡Buen punto! " : "Ojo ahí: ") + mensaje;
            }
        });
    });
}

/* ================= 6. ACORDEON Y BUSCADOR (FAQ) ================= */
function iniciarAcordeonFAQ() {
    var items = document.querySelectorAll(".acordeon-item");
    var buscador = document.getElementById("buscador-faq");

    items.forEach(function (item) {
        var titulo = item.querySelector(".acordeon-titulo");
        if (!titulo) return;

        titulo.addEventListener("click", function () {
            var yaAbierto = item.classList.contains("abierto");
            items.forEach(function (i) { i.classList.remove("abierto"); });
            if (!yaAbierto) item.classList.add("abierto");
        });
    });

    if (buscador) {
        buscador.addEventListener("input", function (e) {
            var texto = e.target.value.toLowerCase().trim();
            items.forEach(function (item) {
                var contenido = item.textContent.toLowerCase();
                item.style.display = contenido.indexOf(texto) !== -1 ? "block" : "none";
            });
        });
    }
}

/* ================= 7. TEST INTERACTIVO DE COMPAÑERO IDEAL ================= */
function iniciarTestAdopcion() {
    var contenedorTest = document.getElementById("test-adopcion");
    if (!contenedorTest) return;

    var preguntas = [
        {
            pregunta: "1. ¿Cómo es el espacio donde viviría tu compañero?",
            opciones: [
                { texto: "Departamento o casa pequeña y tranquila", perfil: "tranquilo" },
                { texto: "Casa con patio o acceso cercano a parques", perfil: "activo" },
                { texto: "Hogar familiar amplio con convivencia diaria", perfil: "companero" }
            ]
        },
        {
            pregunta: "2. ¿Cuánto tiempo al día tienes para paseos y juego?",
            opciones: [
                { texto: "Paseos cortos y momentos relajados en casa", perfil: "tranquilo" },
                { texto: "Más de 1 hora diaria de caminatas o ejercicio", perfil: "activo" },
                { texto: "Tiempo moderado para paseos y compañía constante", perfil: "companero" }
            ]
        },
        {
            pregunta: "3. ¿Cuál es tu experiencia previa cuidando mascotas?",
            opciones: [
                { texto: "Es mi primera vez adoptando", perfil: "companero" },
                { texto: "Ya he tenido perros y sé manejar energía alta", perfil: "activo" },
                { texto: "Prefiero un carácter noble y fácil de adaptar", perfil: "tranquilo" }
            ]
        },
        {
            pregunta: "4. ¿Qué buscas principalmente en tu nuevo amigo?",
            opciones: [
                { texto: "Un compañero sereno para descansar y convivir", perfil: "tranquilo" },
                { texto: "Un amigo aventurero para salir a caminar", perfil: "activo" },
                { texto: "Un integrante leal y cariñoso para toda la familia", perfil: "companero" }
            ]
        }
    ];

    var resultados = {
        tranquilo: {
            titulo: "Perfil ideal: Compañero Tranquilo y Hogareño",
            descripcion: "Te va genial un perrito criollo de temperamento sereno que disfrute las siestas, los paseos tranquilos y la compañía cercana sin requerir ejercicio intenso.",
            imagen: "perro-tranquilo.jpg",
            consejo: "Tip: Prepara una cama cómoda en un rincón tranquilo para su periodo de adaptación."
        },
        activo: {
            titulo: "Perfil ideal: Compañero Activo y Explorador",
            descripcion: "Tu estilo de vida combina perfecto con un perrito juguetón y lleno de energía que ame las caminatas largas, los juegos y explorar contigo.",
            imagen: "perro-activo.jpg",
            consejo: "Tip: Una pechera resistente y paseos diarios serán sus momentos favoritos del día."
        },
        companero: {
            titulo: "Perfil ideal: Compañero Leal y Familiar",
            descripcion: "Encajas muy bien con un perrito sociable, noble y equilibrado que se adapte con cariño a la rutina del hogar y disfrute estar cerca de su familia.",
            imagen: "perro-companero.jpg",
            consejo: "Tip: La paciencia y el refuerzo positivo en sus primeros días fortalecerán su confianza."
        }
    };

    var pasoActual = 0;
    var puntos = { tranquilo: 0, activo: 0, companero: 0 };

    var textoPregunta = document.getElementById("test-pregunta");
    var contenedorOpciones = document.getElementById("test-opciones");
    var barra = document.getElementById("test-progreso");
    var pasoTexto = document.getElementById("test-paso");
    var bloquePreguntas = document.getElementById("test-bloque-preguntas");
    var bloqueResultado = document.getElementById("test-resultado");

    if (!textoPregunta || !contenedorOpciones || !barra || !pasoTexto || !bloquePreguntas || !bloqueResultado) {
        return;
    }

    function renderizarPregunta() {
        var actual = preguntas[pasoActual];
        pasoTexto.textContent = "Pregunta " + (pasoActual + 1) + " de " + preguntas.length;
        barra.style.width = (((pasoActual + 1) / preguntas.length) * 100) + "%";
        textoPregunta.textContent = actual.pregunta;
        contenedorOpciones.innerHTML = "";

        actual.opciones.forEach(function (op) {
            var btn = document.createElement("button");
            btn.className = "opcion-btn";
            btn.textContent = op.texto;
            btn.addEventListener("click", function () {
                puntos[op.perfil]++;
                pasoActual++;
                if (pasoActual < preguntas.length) {
                    renderizarPregunta();
                } else {
                    mostrarResultado();
                }
            });
            contenedorOpciones.appendChild(btn);
        });
    }

    function mostrarResultado() {
        bloquePreguntas.style.display = "none";
        bloqueResultado.style.display = "block";

        var ganador = Object.keys(puntos).reduce(function (a, b) {
            return puntos[a] >= puntos[b] ? a : b;
        });
        var info = resultados[ganador];

        var resTitulo = document.getElementById("res-titulo");
        var resDescripcion = document.getElementById("res-descripcion");
        var resConsejo = document.getElementById("res-consejo");
        var imgEl = document.getElementById("res-imagen");

        if (resTitulo) resTitulo.textContent = info.titulo;
        if (resDescripcion) resDescripcion.textContent = info.descripcion;
        if (resConsejo) resConsejo.textContent = info.consejo;

        if (imgEl) {
            imgEl.src = info.imagen;
            imgEl.onerror = function () {
                imgEl.src = "logo.jpeg";
            };
        }
    }

    var btnReiniciar = document.getElementById("btn-reiniciar-test");
    if (btnReiniciar) {
        btnReiniciar.addEventListener("click", function () {
            pasoActual = 0;
            puntos = { tranquilo: 0, activo: 0, companero: 0 };
            bloqueResultado.style.display = "none";
            bloquePreguntas.style.display = "block";
            renderizarPregunta();
        });
    }

    renderizarPregunta();
}

/* ================= 8. FILTRO DE CUIDADOS ================= */
function iniciarFiltroCuidados() {
    var filtros = document.querySelectorAll(".filtro-cuidado");
    var tarjetas = document.querySelectorAll(".tarjeta-cuidado");
    if (!filtros.length) return;

    filtros.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filtros.forEach(function (b) { b.classList.remove("activo"); });
            btn.classList.add("activo");
            var cat = btn.getAttribute("data-categoria");

            tarjetas.forEach(function (t) {
                var tCat = t.getAttribute("data-categoria");
                t.style.display = (cat === "todos" || tCat === cat) ? "block" : "none";
            });
        });
    });
}

/* ================= 9. ASISTENTE DE MENSAJE (DONACIONES) ================= */
function iniciarGeneradorMensaje() {
    var selector = document.getElementById("motivo-mensaje");
    var cajaTexto = document.getElementById("texto-mensaje");
    var btnCopiar = document.getElementById("btn-copiar-mensaje");
    var avisoCopiado = document.getElementById("aviso-copiado");

    if (!selector || !cajaTexto) return;

    var plantillas = {
        acopio: "Hola, Criollos al Rescate. Me gustaría saber qué artículos están recibiendo actualmente en su centro de acopio y cómo puedo entregar mi apoyo. ¡Gracias!",
        venta: "Hola, Criollos al Rescate. Vi información sobre sus actividades de venta con causa y me encantaría conocer qué productos o dinámicas tienen vigentes.",
        adopcion: "Hola, Criollos al Rescate. Me interesa conocer los requisitos y si actualmente tienen perritos disponibles para adopción responsable."
    };

    selector.addEventListener("change", function () {
        cajaTexto.value = plantillas[selector.value] || plantillas.acopio;
    });

    if (btnCopiar) {
        btnCopiar.addEventListener("click", function () {
            cajaTexto.select();
            navigator.clipboard.writeText(cajaTexto.value).then(function () {
                if (avisoCopiado) {
                    avisoCopiado.style.display = "inline-block";
                    setTimeout(function () {
                        avisoCopiado.style.display = "none";
                    }, 2500);
                }
            });
        });
    }
}

/* ================= 10. MODAL DETALLE EN ACTIVIDADES ================= */
function iniciarModalActividades() {
    var modal = document.getElementById("modal-actividad");
    if (!modal) return;

    var tituloModal = document.getElementById("modal-titulo");
    var textoModal = document.getElementById("modal-texto");
    var cerrarBtn = document.getElementById("cerrar-modal");

    document.querySelectorAll(".btn-detalle-actividad").forEach(function (btn) {
        btn.addEventListener("click", function () {
            if (tituloModal) tituloModal.textContent = btn.getAttribute("data-titulo");
            if (textoModal) textoModal.textContent = btn.getAttribute("data-detalle");
            modal.classList.add("visible");
        });
    });

    if (cerrarBtn) {
        cerrarBtn.addEventListener("click", function () {
            modal.classList.remove("visible");
        });
    }

    modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.classList.remove("visible");
    });
}