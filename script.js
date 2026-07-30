// HỆ THỐNG ĐOM ĐÓM
const firefliesContainer = document.getElementById('fireflies');
const fireflyCount = 50; 
for (let i = 0; i < fireflyCount; i++) {
    let firefly = document.createElement('div');
    firefly.classList.add('firefly');
    let size = Math.random() * 3 + 1; 
    firefly.style.width = `${size}px`;
    firefly.style.height = `${size}px`;
    firefly.style.left = `${Math.random() * 100}vw`;
    firefly.style.top = `${Math.random() * 100}vh`;
    let floatDuration = Math.random() * 6 + 4; 
    let flickerDuration = Math.random() * 2 + 1.5; 
    let delay = Math.random() * 5;
    firefly.style.setProperty('--float-duration', `${floatDuration}s`);
    firefly.style.setProperty('--flicker-duration', `${flickerDuration}s`);
    firefly.style.animationDelay = `${delay}s, ${delay}s`;
    firefliesContainer.appendChild(firefly);
}
// LOGIC LẬT TRANG
const totalPages = 4;
let currentFlippedIndex = 0;
function turnPage(pageNumber) {
    const page = document.getElementById(`page-${pageNumber}`);
    if (page && !page.classList.contains('flipped')) {
        page.classList.add('flipped');
        setTimeout(() => { page.style.zIndex = pageNumber; }, 600); 
        currentFlippedIndex = Math.max(currentFlippedIndex, pageNumber);
    }
}
function turnBack(pageNumber) {
    const page = document.getElementById(`page-${pageNumber}`);
    if (page && page.classList.contains('flipped')) {
        page.classList.remove('flipped');
        setTimeout(() => { page.style.zIndex = totalPages - pageNumber + 1 + 10; }, 600);
        currentFlippedIndex = Math.min(currentFlippedIndex, pageNumber - 1);
    }
}
function jumpToContact() {
    turnPage(2);
    setTimeout(() => { turnPage(3); }, 350); 
}
// SWIPE DETECTOR
const book = document.getElementById('grimoire');
let isDragging = false;
let startX = 0;
const interactiveTags = ['BUTTON', 'INPUT', 'TEXTAREA', 'SPAN', 'IMG'];
book.addEventListener('mousedown', (e) => {
    if(interactiveTags.includes(e.target.tagName) || e.target.closest('.royal-seal') || e.target.closest('.timeline-item')) return;
    isDragging = true; startX = e.pageX;
});
window.addEventListener('mouseup', (e) => {
    if (!isDragging) return; handleSwipe(e.pageX);
});
book.addEventListener('touchstart', (e) => {
    if(interactiveTags.includes(e.target.tagName) || e.target.closest('.royal-seal') || e.target.closest('.timeline-item')) return;
    isDragging = true; startX = e.touches[0].pageX;
});
window.addEventListener('touchend', (e) => {
    if (!isDragging) return; handleSwipe(e.changedTouches[0].pageX);
});
function handleSwipe(endX) {
    isDragging = false; let diff = startX - endX; let swipeThreshold = 60; 
    if (diff > swipeThreshold) {
        if (currentFlippedIndex < totalPages) turnPage(currentFlippedIndex + 1);
    } else if (diff < -swipeThreshold) {
        if (currentFlippedIndex > 0) turnBack(currentFlippedIndex);
    }
}
// CÁC SỰ KIỆN TƯƠNG TÁC
function stampStatus(element, statusText) {
    const stamp = element.querySelector('.stamp');
    if (stamp.classList.contains('active')) { stamp.classList.remove('active'); }
    else { stamp.innerText = `STATUS: ${statusText}`; stamp.classList.add('active'); }
}
function awakenMachineSpirit(element) {
    if(!element.classList.contains('awakened')){
        element.classList.add('awakened');
        setTimeout(() => { element.classList.remove('awakened'); }, 1500);
    }
}
function awakenLegion() { document.body.classList.toggle('blood-mode'); }
function showModal(title, message) {
    const modal = document.getElementById('custom-modal');
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-message').innerText = message;
    modal.classList.add('show');
}
function closeModal() { document.getElementById('custom-modal').classList.remove('show'); }
function transmitMessage(event) {
    event.preventDefault(); 
    showModal("Transmission Secured", '"The Inner Circle acknowledges your pledge. It is an absolute honor to forge this alliance. Await further instructions."');
    document.querySelector('.legion-form').reset();
}
