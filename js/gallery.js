document.addEventListener("DOMContentLoaded", function() {
    // Create the HTML structure for the Lightbox and inject it into the body
    const lightbox = document.createElement('div');
    lightbox.id = 'lightboxModal';
    lightbox.className = 'lightbox-modal';
    lightbox.innerHTML = `
        <span class="close-lightbox">&times;</span>
        <div class="prev-btn">&#10094;</div>
        <div class="next-btn">&#10095;</div>
        <img class="lightbox-content" id="lightboxImg">
        <div id="lightbox-caption"></div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = document.getElementById("lightboxImg");
    const captionText = document.getElementById("lightbox-caption");
    let currentImages = [];
    let currentIndex = 0;

    // Function to update the gallery based on visible images 
    // (Crucial for TQC Dark/Light toggle)
    function updateGalleryImages() {
        const allImgs = document.querySelectorAll('.project-details img:not(.project-main-logo)');
        currentImages = Array.from(allImgs).filter(img => {
            // Only include images that are currently visible on screen
            return window.getComputedStyle(img).display !== 'none';
        });
    }

    // Open Lightbox
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'IMG' && !e.target.classList.contains('project-main-logo')) {
            updateGalleryImages();
            currentIndex = currentImages.indexOf(e.target);
            
            if (currentIndex !== -1) {
                lightbox.style.display = "block";
                lightboxImg.src = e.target.src;
                captionText.innerHTML = e.target.alt;
            }
        }
    });

    // Close Lightbox
    document.querySelector('.close-lightbox').onclick = () => lightbox.style.display = "none";
    lightbox.onclick = (e) => { if(e.target === lightbox) lightbox.style.display = "none"; };

    // Navigation logic
    function showImage(index) {
        if (index >= currentImages.length) index = 0;
        if (index < 0) index = currentImages.length - 1;
        currentIndex = index;
        lightboxImg.src = currentImages[currentIndex].src;
        captionText.innerHTML = currentImages[currentIndex].alt;
    }

    document.querySelector('.prev-btn').onclick = (e) => { e.stopPropagation(); showImage(currentIndex - 1); };
    document.querySelector('.next-btn').onclick = (e) => { e.stopPropagation(); showImage(currentIndex + 1); };

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === "block") {
            if (e.key === "ArrowLeft") showImage(currentIndex - 1);
            if (e.key === "ArrowRight") showImage(currentIndex + 1);
            if (e.key === "Escape") lightbox.style.display = "none";
        }
    });
});