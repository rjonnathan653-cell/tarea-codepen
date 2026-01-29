// Animación extra para la imagen principal document.addEventListener("DOMContentLoaded", () => { const heroImg = document.querySelector(".hero-img"); heroImg.addEventListener("mouseover", () => { heroImg.style.transform = "scale(1.05)"; }); heroImg.addEventListener("mouseout", () => { heroImg.style.transform = "scale(1)"; }); });
// Inicializar los iconos de Lucide
lucide.createIcons();

/**
 * Función para navegar entre secciones (SPA)
 * @param {string} sectionId - El ID de la sección a mostrar
 */
function navigateTo(sectionId) {
    // 1. Ocultar todas las secciones
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // 2. Mostrar la sección seleccionada
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.add('active');
        // Desplazar al inicio de la página suavemente
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 3. Actualizar estado visual en Navegación Escritorio
    document.querySelectorAll('.nav-link').forEach(link => { 
        link.classList.remove('active'); 
    });
    const desktopLink = document.querySelector(`.nav-link[data-page="${sectionId}"]`);
    if(desktopLink) desktopLink.classList.add('active');

    // 4. Actualizar estado visual en Navegación Móvil
    document.querySelectorAll('.mobile-nav').forEach(btn => {
        if(btn.getAttribute('data-page') === sectionId) {
            btn.classList.add('text-red-600');
            btn.classList.remove('text-slate-400');
        } else {
            btn.classList.remove('text-red-600');
            btn.classList.add('text-slate-400');
        }
    });
}