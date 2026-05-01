const galleryImages = [
    ...Array.from({ length: 14 }, (_, i) => ({
        src: `images/Nature/nature (${i + 1}).jpg`,
        title: 'Nature',
        category: 'nature',
        size: 'normal'
    })),

    ...Array.from({ length: 16 }, (_, i) => ({
        src: `images/Car/Car (${i + 1}).jpg`,
        title: 'Car',
        category: 'car',
        size: 'normal'
    })),

    ...[1,2,3,4,5,6,7,8,10,11,12,13,14,15,16].map(i => ({
        src: `images/Food/Food (${i}).jpg`,
        title: 'Food',
        category: 'food',
        size: 'normal'
    })),

    ...Array.from({ length: 27 }, (_, i) => ({
        src: `images/Animals/Animal (${i + 1}).jpg`,
        title: 'Animal',
        category: 'animal',
        size: 'normal'
    })),

    ...Array.from({ length: 12 }, (_, i) => ({
        src: `images/Architecture/Architecture (${i + 1}).jpg`,
        title: 'Architecture',
        category: 'architecture',
        size: 'normal'
    })),

    ...Array.from({ length: 24 }, (_, i) => ({
        src: `images/People/People (${i + 1}).jpg`,
        title: 'People',
        category: 'people',
        size: 'normal'
    })),

    ...Array.from({ length: 35 }, (_, i) => ({
        src: `images/Abstract/abstract (${i + 1}).jpg`,
        title: 'Abstract',
        category: 'abstract',
        size: 'normal'
    })),
];

let currentImageIndex = 0;
let filteredImages = [];

let currentSearchTerm = '';
let currentCategoryFilter = 'all';

const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');

function shuffleArray(array) {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function applyFilters() {
    let result = [...galleryImages];

    if (currentCategoryFilter !== 'all') {
        result = result.filter(img => img.category === currentCategoryFilter);
    }

    if (currentSearchTerm) {
        result = result.filter(img => {
            return (
                img.title.toLowerCase().includes(currentSearchTerm) ||
                img.category.toLowerCase().includes(currentSearchTerm)
            );
        });
    }

    filteredImages = shuffleArray(result);

    const items = galleryGrid.querySelectorAll('.gallery-item');
    items.forEach(item => item.classList.add('fade-out'));

    setTimeout(() => {
        renderGallery(filteredImages);
        updateSearchUI();
    }, 300);
}

searchInput.addEventListener('input', (e) => {
    currentSearchTerm = e.target.value.toLowerCase().trim();
    applyFilters();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentCategoryFilter = btn.getAttribute('data-filter').toLowerCase();
        applyFilters();
    });
});

function renderGallery(images) {
    galleryGrid.innerHTML = '';

    images.forEach((img, index) => {
        const item = document.createElement('div');
        item.className = `gallery-item ${img.size} fade-in`;

        item.innerHTML = `
            <img src="${img.src}" alt="${img.title}" loading="lazy"
                 onerror="this.onerror=null; this.src='images/Nature/nature (1).jpg';">
            <div class="overlay">
                <div class="zoom-icon">&#128269;</div>
                <h4>${img.title}</h4>
                <p>${img.category}</p>
            </div>
        `;

        item.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(item);
    });
}

function updateSearchUI() {
    const searchCount = document.getElementById('searchCount');
    const noResults = document.getElementById('noResults');

    if (filteredImages.length === 0) {
        noResults.style.display = 'block';
        searchCount.textContent = '';
    } else {
        noResults.style.display = 'none';
        searchCount.textContent = `${filteredImages.length} images`;
    }
}

function openLightbox(index) {
    currentImageIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightbox() {
    const img = filteredImages[currentImageIndex];
    lightboxImg.src = img.src;
    lightboxTitle.textContent = img.title;
    lightboxCategory.textContent = img.category;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateLightbox();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

filteredImages = shuffleArray(galleryImages);
renderGallery(filteredImages);
updateSearchUI();