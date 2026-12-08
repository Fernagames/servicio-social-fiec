/* ============================================================
   SCRIPT COMPLETO Y SEGURO – LANDING PAGE SERVICIO SOCIAL FIEC
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ============================================================
       1. MENÚ HAMBURGUESA (RESPONSIVE)
       ============================================================ */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            const isOpen = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen);
        });

        // Cerrar el menú al hacer clic en un enlace (en móvil)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ============================================================
       2. ACORDEÓN FAQ (ACCESIBLE)
       ============================================================ */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function () {
            const answer = this.nextElementSibling;
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Cerrar todas las respuestas
            faqQuestions.forEach(q => {
                q.setAttribute('aria-expanded', 'false');
                if (q.nextElementSibling) q.nextElementSibling.style.maxHeight = null;
            });

            // Abrir la seleccionada si estaba cerrada
            if (!isExpanded && answer) {
                this.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ============================================================
       3. BUSCADOR INTERNO (SEGURO)
       ============================================================ */
    const buscador = document.getElementById('buscador');
    const resultadosBusqueda = document.getElementById('resultadosBusqueda');

    const contenidoIndexado = [
        { titulo: '¿Qué es el Servicio Social?', texto: 'Definición, objetivos y modalidades.', ancla: 'servicio-social.html' },
        { titulo: 'Requisitos', texto: 'Matrícula, primer año, índice y seminario.', ancla: 'estudiantes.html#requisitos' },
        { titulo: 'Proceso', texto: 'Pasos para realizar el Servicio Social.', ancla: 'estudiantes.html#proceso' },
        { titulo: 'Duración', texto: 'Horas según el año de ingreso (130/65).', ancla: 'estudiantes.html#duracion' },
        { titulo: 'Documentación', texto: 'Formularios y seguro estudiantil.', ancla: 'estudiantes.html#documentacion' },
        { titulo: 'Proyectos vigentes', texto: 'Catálogo de proyectos disponibles.', ancla: 'proyectos.html' },
        { titulo: 'Tutores', texto: 'Responsabilidades de los asesores.', ancla: 'tutores.html' },
        { titulo: 'Contacto', texto: 'Información de la coordinación.', ancla: 'contacto.html' }
    ];

    if (buscador && resultadosBusqueda) {
        buscador.addEventListener('input', function () {
            const termino = this.value.trim().toLowerCase();
            resultadosBusqueda.innerHTML = '';

            if (termino.length < 2) return;

            const coincidencias = contenidoIndexado.filter(item => 
                item.titulo.toLowerCase().includes(termino) || 
                item.texto.toLowerCase().includes(termino)
            );

            if (coincidencias.length === 0) {
                const div = document.createElement('div');
                div.className = 'result-item';
                div.textContent = `No se encontraron resultados para "${termino}".`;
                resultadosBusqueda.appendChild(div);
                return;
            }

            coincidencias.forEach(item => {
                const div = document.createElement('div');
                div.className = 'result-item';
                div.setAttribute('role', 'button');
                div.setAttribute('tabindex', '0');

                const strong = document.createElement('strong');
                strong.textContent = item.titulo + ': ';
                div.appendChild(strong);

                const span = document.createElement('span');
                span.textContent = item.texto;
                div.appendChild(span);

                const irAEnlace = () => { window.location.href = item.ancla; };
                
                div.addEventListener('click', irAEnlace);
                div.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); irAEnlace(); }
                });

                resultadosBusqueda.appendChild(div);
            });
        });
    }

    /* ============================================================
       4. CATÁLOGO DINÁMICO (SEGURO)
       ============================================================ */
    const catalogoProyectos = document.getElementById('catalogoProyectos');

    if (catalogoProyectos) {
        fetch('data/proyectos.json')
            .then(respuesta => {
                if (!respuesta.ok) throw new Error('Error al cargar JSON');
                return respuesta.json();
            })
            .then(datos => {
                catalogoProyectos.innerHTML = '';

                const fechaDiv = document.createElement('p');
                fechaDiv.className = 'note';
                fechaDiv.textContent = 'Última actualización del catálogo: ' + datos.fechaActualizacion;
                catalogoProyectos.parentNode.insertBefore(fechaDiv, catalogoProyectos);

                if (datos.proyectos.length === 0) {
                    catalogoProyectos.innerHTML = '<p>No hay proyectos registrados.</p>';
                    return;
                }

                datos.proyectos.forEach(proyecto => {
                    const card = document.createElement('article');
                    card.className = 'card';

                    const titulo = document.createElement('h3');
                    titulo.textContent = proyecto.titulo;

                    const desc = document.createElement('p');
                    desc.textContent = proyecto.descripcion;

                    const detalles = document.createElement('ul');
                    detalles.className = 'list';
                    
                    const items = [
                        { etiqueta: 'Modalidad', valor: proyecto.modalidad },
                        { etiqueta: 'Cupos', valor: proyecto.cupos },
                        { etiqueta: 'Requisitos', valor: proyecto.requisitos }
                    ];

                    items.forEach(item => {
                        const li = document.createElement('li');
                        const strong = document.createElement('strong');
                        strong.textContent = item.etiqueta + ': ';
                        li.appendChild(strong);
                        li.appendChild(document.createTextNode(item.valor));
                        detalles.appendChild(li);
                    });

                    card.appendChild(titulo);
                    card.appendChild(desc);
                    card.appendChild(detalles);
                    catalogoProyectos.appendChild(card);
                });
            })
            .catch(error => {
                console.error(error);
                catalogoProyectos.innerHTML = '<p class="note">Catálogo no disponible.</p>';
            });
    }

    /* ============================================================
       5. FECHA DE ACTUALIZACIÓN Y BOTÓN ARRIBA
       ============================================================ */
    const fechaMod = new Date(document.lastModified).toLocaleDateString('es-PA', { year: 'numeric', month: 'long', day: 'numeric' });
    if (document.getElementById('fechaActualizacion')) document.getElementById('fechaActualizacion').textContent = fechaMod;
    if (document.getElementById('fechaFooter')) document.getElementById('fechaFooter').textContent = fechaMod;

    const btnVolver = document.getElementById('btnVolverArriba');
    if (btnVolver) {
        window.addEventListener('scroll', () => btnVolver.classList.toggle('visible', window.scrollY > 300));
        btnVolver.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
});