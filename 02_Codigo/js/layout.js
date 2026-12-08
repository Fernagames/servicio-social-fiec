document.addEventListener('DOMContentLoaded', function() {
    const headerHTML = `
    <div class="update-banner">
        <div class="container">
            <p>Última actualización: <span id="fechaActualizacion">cargando...</span> | Información sujeta a validación.</p>
        </div>
    </div>
    <header class="header">
        <div class="container header-container">
            <div class="logo-group">
                <img src="img/logo-up.png" alt="Logo UP" class="logo-img">
                <div class="logo-divider"></div>
                <img src="img/logo-fiec.png" alt="Logo FIEC" class="logo-img">
            </div>
            <div class="header-titles">
                <span class="logo-title">FIEC – CRU de Los Santos</span>
                <span class="logo-subtitle">Servicio Social</span>
            </div>
            <button class="menu-toggle" id="menuToggle" aria-label="Abrir menú"><span></span><span></span><span></span></button>
            <nav class="nav" id="navMenu">
                <ul class="nav-list">
                    <li><a href="index.html">Inicio</a></li>
                    <li class="dropdown">
                        <a href="servicio-social.html" class="dropbtn">Servicio Social &#9662;</a>
                        <ul class="dropdown-content">
                            <li><a href="servicio-social.html#definicion">¿Qué es?</a></li>
                            <li><a href="servicio-social.html#objetivos">Objetivos</a></li>
                            <li><a href="servicio-social.html#modalidades">Modalidades</a></li>
                        </ul>
                    </li>
                    <li class="dropdown">
                        <a href="estudiantes.html" class="dropbtn">Estudiantes &#9662;</a>
                        <ul class="dropdown-content">
                            <li><a href="estudiantes.html#requisitos">Requisitos</a></li>
                            <li><a href="estudiantes.html#proceso">Proceso</a></li>
                            <li><a href="estudiantes.html#duracion">Duración</a></li>
                            <li><a href="estudiantes.html#documentacion">Documentación</a></li>
                            <li><a href="estudiantes.html#derechos">Derechos y Deberes</a></li>
                        </ul>
                    </li>
                    <li><a href="tutores.html">Tutores</a></li>
                    <li><a href="proyectos.html">Proyectos</a></li>
                    <li><a href="faq.html">FAQ</a></li>
                    <li><a href="contacto.html">Contacto</a></li>
                </ul>
            </nav>
        </div>
    </header>
    `;

    const footerHTML = `
    <footer class="footer">
        <div class="container">
            <p>Universidad de Panamá – FIEC – Centro Regional Universitario de Los Santos</p>
            <p>Proyecto N.º 22 – Landing page informativa del Servicio Social | Estudiante: Fernando Márquez</p>
            <p><a href="https://www.up.ac.pa" target="_blank">Sitio oficial de la Universidad de Panamá</a></p>
            <p class="footer-note">Última actualización: <span id="fechaFooter">cargando...</span> | Información sujeta a validación.</p>
        </div>
    </footer>
    <button id="btnVolverArriba" class="btn-volver-arriba" aria-label="Volver arriba"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 24px; height: 24px;"><polyline points="18 15 12 9 6 15"></polyline></svg></button>
    `;

    document.body.insertAdjacentHTML('afterbegin', headerHTML);
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () { navMenu.classList.toggle('active'); });
    }

    const fecha = new Date(document.lastModified).toLocaleDateString('es-PA', { year: 'numeric', month: 'long', day: 'numeric' });
    if (document.getElementById('fechaActualizacion')) document.getElementById('fechaActualizacion').textContent = fecha;
    if (document.getElementById('fechaFooter')) document.getElementById('fechaFooter').textContent = fecha;
    
    const btnVolver = document.getElementById('btnVolverArriba');
    if (btnVolver) {
        window.addEventListener('scroll', () => { btnVolver.classList.toggle('visible', window.scrollY > 300); });
        btnVolver.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
});