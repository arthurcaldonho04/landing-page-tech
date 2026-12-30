const certLinks = document.querySelectorAll('.cert-link[data-cert]');
const certModal = document.getElementById('certModal');
const certModalFrame = document.getElementById('certModalFrame');
const certModalClose = document.getElementById('certModalClose');
const certModalDialog = certModal.querySelector('.cert-modal');

let lastFocusedElement = null;

function openCertModal(url) {
    lastFocusedElement = document.activeElement;
    certModalFrame.src = url;
    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    // Shift focus to the close button inside the modal for accessibility
    setTimeout(() => {
        certModalClose.focus();
    }, 100);
}

function closeCertModal() {
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    certModalFrame.src = '';
    // Restore focus to the element that opened the modal
    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

certLinks.forEach(button => {
    button.addEventListener('click', () => {
        const certUrl = button.dataset.cert;
        if (certUrl) openCertModal(certUrl);
    });
});

certModalClose.addEventListener('click', closeCertModal);
certModal.addEventListener('click', event => {
    if (!certModalDialog.contains(event.target)) {
        closeCertModal();
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && certModal.classList.contains('active')) {
        closeCertModal();
    }
});

// Animação de revelação ao rolar a página (Scroll Reveal com Intersection Observer)
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Deixa de observar para economizar processamento após revelar
        }
    });
}, {
    threshold: 0.15, // Gatilho ativado quando 15% do elemento estiver visível
    rootMargin: '0px 0px -50px 0px' // Margem inferior de segurança para suavizar a entrada
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});
