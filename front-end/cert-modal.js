const certLinks = document.querySelectorAll('.cert-link');
const certModal = document.getElementById('certModal');
const certModalFrame = document.getElementById('certModalFrame');
const certModalClose = document.getElementById('certModalClose');
const certModalDialog = certModal.querySelector('.cert-modal');

function openCertModal(url) {
    certModalFrame.src = url;
    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
}

function closeCertModal() {
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    certModalFrame.src = '';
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
