'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const CONTACT = {
        email: 'jesu123456789pere@gmail.com'
    };

    const PROJECTS = {
        pos: {
            kicker: 'SaaS · Backend · Pagos',
            title: 'SaaS POS Multi-Tenant + IA',
            video: 'https://player.vimeo.com/video/1215131349',
            problem: 'Muchos negocios pequeños siguen separando caja, inventario, pagos y reportes en herramientas distintas. Eso genera errores de stock, poca visibilidad del rendimiento y pérdida de ventas cuando la conexión a internet no es estable.',
            solution: 'Desarrollé una plataforma SaaS multiempresa que centraliza ventas, inventario, cobros QR y reportes. La solución aplica aislamiento por empresaId, webhooks de Mercado Pago, asistencia con Google Gemini para OCR y analítica, seguridad con Spring Security y sincronización offline parcial.',
            technologies: ['Java 17', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Supabase', 'Maven', 'Docker'],
            engineering: ['Google Gemini API para OCR y analítica', 'Webhooks de Mercado Pago', 'Arquitectura multi-tenant', 'Modo offline parcial']
        },
        bcp: {
            kicker: 'Banca · Seguridad · API REST',
            title: 'API Bancaria y Cliente de Escritorio',
            video: 'https://player.vimeo.com/video/1215087415',
            problem: 'Un sistema bancario necesita controlar operaciones sensibles como transferencias, depósitos y retiros sin exponer datos ni mezclar permisos entre usuarios y administradores.',
            solution: 'Construí una arquitectura cliente-servidor con Java Swing y Spring Boot. Modelé una base relacional de 38 tablas en Oracle, implementé autenticación stateless con JWT, control de acceso por roles y consultas dinámicas con QueryDSL y Spring Data JPA.',
            technologies: ['Java 21', 'Java Swing', 'Spring Boot', 'Spring Security', 'Oracle Database', 'Hibernate', 'QueryDSL', 'Maven'],
            engineering: ['Autenticación JWT stateless', 'Control de acceso por roles RBAC', 'Normalización de base de datos', 'API REST cliente-servidor']
        },
        pcm: {
            kicker: 'Gobierno · Control de accesos',
            title: 'Sistema de Gestión de Visitas (PCM)',
            video: 'https://player.vimeo.com/video/1215098763',
            problem: 'Las sedes institucionales requieren registrar visitantes, acompañantes y autorizaciones con trazabilidad. Un flujo manual vuelve lento el ingreso y dificulta auditar movimientos en tiempo real.',
            solution: 'Lideré el modelado UML del sistema y desarrollé una plataforma web para registrar visitas, gestionar autorizaciones, consultar reportes y conectar un lector de DNI funcional para agilizar el control de acceso.',
            technologies: ['PHP', 'Laravel', 'Blade', 'CSS', 'PostgreSQL', 'Git'],
            engineering: ['Modelado UML antes de la implementación', 'Flujos de autorización institucional', 'Integración funcional con lector de DNI', 'Reportes de visitas y acompañantes']
        }
    };

    const copyButton = document.getElementById('copy-email');
    const githubLink = document.getElementById('github-link');
    const linkedinLink = document.getElementById('linkedin-link');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    const modal = document.getElementById('project-modal');
    const closeModalButton = document.querySelector('.close-modal');
    const projectCards = document.querySelectorAll('.project-card');

    const modalElements = {
        kicker: document.getElementById('modal-kicker'),
        title: document.getElementById('modal-title'),
        problem: document.getElementById('modal-problem'),
        solution: document.getElementById('modal-solution'),
        technologies: document.getElementById('modal-tech'),
        engineeringSection: document.getElementById('modal-engineering-section'),
        engineering: document.getElementById('modal-engineering'),
        video: document.getElementById('modal-video'),
        github: document.getElementById('modal-github'),
        docs: document.getElementById('modal-docs')
    };

    let toastTimer;

    const isPlaceholderLink = (url) => !url || url.trim() === '' || url === '#';

    const showToast = (message = 'Correo copiado') => {
        if (!toast || !toastMessage) return;
        window.clearTimeout(toastTimer);
        toastMessage.textContent = message;
        toast.classList.add('is-visible');
        toastTimer = window.setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2300);
    };

    const copyText = async (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
    };

    const bindProfileLink = (element, label) => {
        if (!element) return; 

        const url = element.getAttribute('href');
        if (isPlaceholderLink(url)) {
            element.classList.add('is-placeholder');
            element.addEventListener('click', (event) => {
                event.preventDefault();
                showToast(`Agrega tu enlace de ${label}`);
            });
        }
    };

    const setProjectLink = (element, url) => {
        if (!element) return;

        if (isPlaceholderLink(url)) {
            element.style.display = 'none';
        } else {
            element.style.display = '';
            element.href = url;
        }
    };

    const renderTagList = (target, items) => {
        if (!target) return;
        target.innerHTML = '';

        items.forEach((text) => {
            const item = document.createElement('li');
            const icon = document.createElement('i');

            icon.className = 'fa-solid fa-circle-check';
            icon.setAttribute('aria-hidden', 'true');
            item.append(icon, document.createTextNode(text));
            target.appendChild(item);
        });
    };

    const openProjectModal = (card) => {
        if (!modal) return;
        const projectId = card.dataset.projectId;
        const project = PROJECTS[projectId];

        if (!project) return;

        if (modalElements.kicker) modalElements.kicker.textContent = project.kicker;
        if (modalElements.title) modalElements.title.textContent = project.title;
        if (modalElements.problem) modalElements.problem.textContent = project.problem;
        if (modalElements.solution) modalElements.solution.textContent = project.solution;
        if (modalElements.video) modalElements.video.src = `${project.video}?autoplay=1&title=0&byline=0&portrait=0`;

        renderTagList(modalElements.technologies, project.technologies);
        renderTagList(modalElements.engineering, project.engineering);
        
        if (modalElements.engineeringSection) {
            modalElements.engineeringSection.hidden = project.engineering.length === 0;
        }

        setProjectLink(modalElements.github, card.dataset.github);
        setProjectLink(modalElements.docs, card.dataset.docs);

        modal.showModal();
        document.body.classList.add('modal-open');
    };

    const closeProjectModal = () => {
        if (modal && modal.open) {
            modal.close();
        }
    };

    const resetModal = () => {
        if (modalElements.video) modalElements.video.src = '';
        document.body.classList.remove('modal-open');
    };

    // Event Listeners seguros
    if (copyButton) {
        copyButton.addEventListener('click', async () => {
            try {
                await copyText(CONTACT.email);
                showToast('Correo copiado');
            } catch (error) {
                console.error('No se pudo copiar el correo:', error);
                showToast('Copia manualmente el correo');
            }
        });
    }

    bindProfileLink(githubLink, 'GitHub');
    bindProfileLink(linkedinLink, 'LinkedIn');

    if (projectCards) {
        projectCards.forEach((card) => {
            card.addEventListener('click', () => openProjectModal(card));
            card.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openProjectModal(card);
                }
            });
        });
    }

    if (closeModalButton) closeModalButton.addEventListener('click', closeProjectModal);
    
    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeProjectModal();
            }
        });
        modal.addEventListener('close', resetModal);
    }
});