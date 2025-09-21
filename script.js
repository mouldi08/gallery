document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.querySelector('.gallery');
  const loading = document.getElementById('loading');
  const filterButtons = document.querySelectorAll('.filter-buttons button');
  const galleryItems = document.querySelectorAll('.gallery-item');

  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox.querySelector('.enlarged');
  const closeBtn = lightbox.querySelector('.close');

  // Animate and show gallery
  function showGallery() {
    gallery.classList.add('show');
    galleryItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('visible');
      }, index * 100);
    });
  }

  // Update category counters
  function updateCounters() {
    const counts = { all: galleryItems.length, Nature: 0, People: 0, Abstract: 0 };

    galleryItems.forEach(item => {
      const cat = item.getAttribute('data-category');
      if (counts[cat] !== undefined) counts[cat]++;
    });

    filterButtons.forEach(button => {
      const filter = button.getAttribute('data-filter');
      const countSpan = button.querySelector('.count');
      if (countSpan) {
        countSpan.textContent = counts[filter] || 0;
      }
    });
  }

  // Filter logic
  function applyFilter(filter) {
    galleryItems.forEach(item => {
      const cat = item.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        item.style.display = 'block';
        setTimeout(() => item.classList.add('visible'), 10);
      } else {
        item.style.display = 'none';
        item.classList.remove('visible');
      }
    });
  }

  // Filter button events
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      applyFilter(filter);
    });
  });


  // Lightbox events
  galleryItems.forEach(item => {
    const img = item.querySelector('img');
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.style.display = 'flex';
    });
  });

  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      lightboxImg.src = '';
    }
  });

  // Init
  updateCounters();
  setTimeout(() => {
    loading.style.display = 'none';
    showGallery();
  }, 500);
});

document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.querySelector('.gallery');
  const loading = document.getElementById('loading');
  const filterButtons = document.querySelectorAll('.filter-buttons button');
  const galleryItems = document.querySelectorAll('.gallery-item');

  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox.querySelector('.enlarged');
  const closeBtn = lightbox.querySelector('.close');

  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Load saved theme or use system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.classList.toggle('dark-mode', savedTheme === 'dark');
    updateToggleIcon();
  } else {
    // Use prefers-color-scheme if no saved theme
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      body.classList.add('dark-mode');
      updateToggleIcon();
    }
  }

  // Update toggle button icon based on current mode
  function updateToggleIcon() {
    if (body.classList.contains('dark-mode')) {
      themeToggle.textContent = '☀️'; // Sun icon for light mode toggle
    } else {
      themeToggle.textContent = '🌙'; // Moon icon for dark mode toggle
    }
  }

  // Theme toggle event
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
    updateToggleIcon();
  });

  // Animate and show gallery
  function showGallery() {
    gallery.classList.add('show');
    galleryItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('visible');
      }, index * 100);
    });
  }

  // Update category counters
  function updateCounters() {
    const counts = { all: galleryItems.length, Nature: 0, People: 0, Abstract: 0 };

    galleryItems.forEach(item => {
      const cat = item.getAttribute('data-category');
      if (counts[cat] !== undefined) counts[cat]++;
    });

    filterButtons.forEach(button => {
      const filter = button.getAttribute('data-filter');
      const countSpan = button.querySelector('.count');
      if (countSpan) {
        countSpan.textContent = counts[filter] || 0;
      }
    });
  }

  // Filter logic
  function applyFilter(filter) {
    galleryItems.forEach(item => {
      const cat = item.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        item.style.display = 'block';
        setTimeout(() => item.classList.add('visible'), 10);
      } else {
        item.style.display = 'none';
        item.classList.remove('visible');
      }
    });
  }

  // Filter button events
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      applyFilter(filter);
    });
  });

  // Lightbox events
  galleryItems.forEach(item => {
    const img = item.querySelector('img');
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.style.display = 'flex';
    });
  });

  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      lightboxImg.src = '';
    }
  });

  // Init
  updateCounters();
  setTimeout(() => {
    loading.style.display = 'none';
    showGallery();
  }, 500);
});
