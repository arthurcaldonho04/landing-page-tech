const certTrack = document.getElementById('certTrack');

let isDown = false;
let startX = 0;
let startScrollLeft = 0;
let dragDistance = 0;

function startDrag(pageX) {
    isDown = true;
    dragDistance = 0;
    startX = pageX;
    startScrollLeft = certTrack.scrollLeft;
    certTrack.classList.add('dragging');
}

function moveDrag(pageX) {
    if (!isDown) return;
    const delta = pageX - startX;
    dragDistance = Math.abs(delta);
    certTrack.scrollLeft = startScrollLeft - delta;
}

function endDrag() {
    isDown = false;
    certTrack.classList.remove('dragging');
}

certTrack.addEventListener('mousedown', event => {
    startDrag(event.pageX);
});

window.addEventListener('mousemove', event => {
    if (!isDown) return;
    event.preventDefault();
    moveDrag(event.pageX);
});

window.addEventListener('mouseup', endDrag);
certTrack.addEventListener('mouseleave', endDrag);

// Evita que o clique no botão "Ver certificado" abra o modal logo após um arraste
certTrack.addEventListener('click', event => {
    if (dragDistance > 5) {
        event.preventDefault();
        event.stopPropagation();
    }
}, true);
