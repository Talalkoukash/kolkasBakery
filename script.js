document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mainNav = document.getElementById('mainNav');

  hamburgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    hamburgerBtn.classList.toggle('active');
  });

  document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburgerBtn.classList.remove('active');
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  /* ---------- Category tab switching ---------- */
  const catButtons = document.querySelectorAll('.cat-btn');
  const panels = document.querySelectorAll('.menu-panel');
  const noResults = document.getElementById('noResults');

  function showCategory(targetId) {
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === targetId);
      panel.querySelectorAll('.product-card').forEach(card => { card.style.display = ''; });
    });
    noResults.hidden = true;
  }

  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showCategory(btn.dataset.target);
      if (searchInput.value) searchInput.value = '';
    });
  });

  /* ---------- Search: toggle open + live filter across all categories ---------- */
  const searchBox = document.getElementById('searchBox');
  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('searchInput');

  function resetSearch() {
    const activeBtn = document.querySelector('.cat-btn.active') || catButtons[0];
    showCategory(activeBtn.dataset.target);
  }

  searchBtn.addEventListener('click', () => {
    const opening = !searchBox.classList.contains('open');
    searchBox.classList.toggle('open');

    if (opening) {
      searchInput.focus();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      searchInput.value = '';
      resetSearch();
    }
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();

    if (!query) { resetSearch(); return; }

    let anyMatch = false;

    panels.forEach(panel => {
      let panelMatch = false;
      panel.querySelectorAll('.product-card').forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        const isMatch = name.includes(query) || desc.includes(query);
        card.style.display = isMatch ? '' : 'none';
        if (isMatch) { panelMatch = true; anyMatch = true; }
      });
      panel.classList.toggle('active', panelMatch);
    });

    noResults.hidden = anyMatch;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchBox.classList.contains('open')) {
      searchBox.classList.remove('open');
      searchInput.value = '';
      resetSearch();
    }
  });

  /* ---------- Add-to-cart pulse (front-end only, no cart state) ---------- */
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.add('added');
      setTimeout(() => btn.classList.remove('added'), 400);
    });
  });

  /* ---------- Newsletter (front-end only, no backend) ---------- */
  const newsletterBtn = document.getElementById('newsletterBtn');
  const newsletterEmail = document.getElementById('newsletterEmail');
  newsletterBtn.addEventListener('click', () => {
    if (newsletterEmail.value.trim()) {
      newsletterEmail.value = '';
      newsletterBtn.textContent = 'Subscribed ✓';
      setTimeout(() => { newsletterBtn.textContent = 'Subscribe'; }, 2500);
    }
  });

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

});