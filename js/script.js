// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('mobile-menu');
  const header = document.getElementById('main-header');

  if (toggle && header) {
    toggle.addEventListener('click', function () {
      header.classList.toggle('nav-active');
      const icon = toggle.querySelector('i');
      if (header.classList.contains('nav-active')) {
        icon.classList.replace('fa-bars', 'fa-times');
      } else {
        icon.classList.replace('fa-times', 'fa-bars');
      }
    });

    // Close on nav link click
    header.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('nav-active');
        const icon = toggle.querySelector('i');
        icon.classList.replace('fa-times', 'fa-bars');
      });
    });
  }

  // Gallery Lightbox
  const gallerySelectors = '.bento-gallery, .cave-gallery, .product-gallery';
  const galleries = document.querySelectorAll(gallerySelectors);

  if (galleries.length > 0) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Agrandissement de l’image');
    overlay.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="Fermer"><i class="fas fa-times"></i></button>' +
      '<button type="button" class="lightbox-prev" aria-label="Image précédente"><i class="fas fa-chevron-left"></i></button>' +
      '<div class="lightbox-content">' +
        '<img class="lightbox-img" src="" alt="">' +
        '<p class="lightbox-caption"></p>' +
      '</div>' +
      '<button type="button" class="lightbox-next" aria-label="Image suivante"><i class="fas fa-chevron-right"></i></button>';

    document.body.appendChild(overlay);

    const imgEl = overlay.querySelector('.lightbox-img');
    const captionEl = overlay.querySelector('.lightbox-caption');
    const closeBtn = overlay.querySelector('.lightbox-close');
    const prevBtn = overlay.querySelector('.lightbox-prev');
    const nextBtn = overlay.querySelector('.lightbox-next');

    let currentGroup = [];
    let currentIndex = 0;

    function showImage(index) {
      if (currentGroup.length === 0) return;
      currentIndex = (index + currentGroup.length) % currentGroup.length;
      const targetImg = currentGroup[currentIndex];
      imgEl.src = targetImg.currentSrc || targetImg.src;
      imgEl.alt = targetImg.alt || '';
      captionEl.textContent = targetImg.alt || '';
      captionEl.style.display = targetImg.alt ? 'block' : 'none';
      const showNav = currentGroup.length > 1;
      prevBtn.style.display = showNav ? 'flex' : 'none';
      nextBtn.style.display = showNav ? 'flex' : 'none';
    }

    function openLightbox(group, index) {
      currentGroup = group;
      showImage(index);
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    galleries.forEach(function (gallery) {
      const imgs = Array.from(gallery.querySelectorAll('img'));
      imgs.forEach(function (img, idx) {
        img.addEventListener('click', function () {
          openLightbox(imgs, idx);
        });
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      showImage(currentIndex - 1);
    });
    nextBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      showImage(currentIndex + 1);
    });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!overlay.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    });
  }
});
