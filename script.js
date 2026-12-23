const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

const images = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

const closeBtn = document.getElementById('close-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const zoomInBtn = document.getElementById('zoom-in');
const zoomOutBtn = document.getElementById('zoom-out');
const zoomText = document.getElementById('zoom-text');


let currentIndex = 0;
let currentZoom = 1;

let imageUrls = [];
for (let i = 0; i < images.length; i++) {
    imageUrls.push(images[i].src);
}

themeToggle.addEventListener('click', function() {
    body.classList.toggle('dark-mode');
    // remember the theme on other pages
    localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
});

function loadTheme() {
    body.classList.toggle('dark-mode', localStorage.getItem('theme') === 'dark');
}
loadTheme();
// also update when the page is reopened with the Back button
window.addEventListener('pageshow', loadTheme);

// The lightbox exists only on category pages
if (lightbox) {

    for (let i = 0; i < images.length; i++) {
        images[i].addEventListener('click', function() {
            currentIndex = i;
            updateLightboxImage();
            lightbox.classList.remove('lightbox-hidden');
        });
    }

    closeBtn.addEventListener('click', function() {
        lightbox.classList.add('lightbox-hidden');
        resetZoom();
    });

    nextBtn.addEventListener('click', function() {
        currentIndex = currentIndex + 1;
        if (currentIndex >= imageUrls.length) {
            currentIndex = 0;
        }
        updateLightboxImage();
    });

    prevBtn.addEventListener('click', function() {
        currentIndex = currentIndex - 1;
        if (currentIndex < 0) {
            currentIndex = imageUrls.length - 1;
        }
        updateLightboxImage();
    });

    zoomInBtn.addEventListener('click', function() {
        if (currentZoom < 3) {
            currentZoom = currentZoom + 0.5;
            applyZoom();
        }
    });

    zoomOutBtn.addEventListener('click', function() {
        if (currentZoom > 1) {
            currentZoom = currentZoom - 0.5;
            applyZoom();
        }
    });

    function updateLightboxImage() {
        lightboxImg.src = imageUrls[currentIndex];
        resetZoom();
    }

    function applyZoom() {
        lightboxImg.style.transform = "scale(" + currentZoom + ")";
        zoomText.innerText = Math.round(currentZoom * 100) + "%";
    }

    function resetZoom() {
        currentZoom = 1;
        applyZoom();
    }
}
