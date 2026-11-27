'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const EMAIL = 'jesu123456789pere@gmail.com';

    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const modal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video');
    const modalTitle = document.getElementById('video-title');
    const closeModalButton = document.querySelector('.close-modal');

    let toastTimer;

    const showToast = (message) => {
        if (!toast || !toastMessage) return;
        window.clearTimeout(toastTimer);
        toastMessage.textContent = message;
        toast.classList.add('is-visible');
        toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2300);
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

    // Copiar correo (botones del hero y de contacto)
    document.querySelectorAll('.js-copy-email').forEach((button) => {
        button.addEventListener('click', async () => {
            try {
                await copyText(EMAIL);
                showToast('Correo copiado');
            } catch (error) {
                console.error('No se pudo copiar el correo:', error);
                showToast(EMAIL);
            }
        });
    });

    // Modal de video de cada caso de estudio
    const openVideo = (button) => {
        if (!modal || !modalVideo) return;
        modalVideo.src = `${button.dataset.video}?autoplay=1&title=0&byline=0&portrait=0`;
        if (modalTitle) modalTitle.textContent = button.dataset.title || '';
        modal.showModal();
        document.body.classList.add('modal-open');
    };

    document.querySelectorAll('.js-open-video').forEach((button) => {
        button.addEventListener('click', () => openVideo(button));
    });

    if (closeModalButton) {
        closeModalButton.addEventListener('click', () => modal.close());
    }

    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) modal.close();
        });
        modal.addEventListener('close', () => {
            if (modalVideo) modalVideo.src = '';
            document.body.classList.remove('modal-open');
        });
    }
});
