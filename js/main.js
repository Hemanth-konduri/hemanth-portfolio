(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  var toggleBtns = [].slice.call(document.querySelectorAll('.theme-toggle, .dock-theme'));
  var dockThemeLabel = document.querySelector('.dock-theme-label');
  var header = document.querySelector('header');
  var dock = document.querySelector('.dock');
  var dockBtn = document.querySelector('.dock-btn');
  var dockMenu = document.querySelector('.dock-menu');
  var printBtn = document.querySelector('[data-print]');
  if (printBtn) {
    printBtn.addEventListener('click', function(){ window.print(); });
  }
  var theme = 'light';
  try {
    if (localStorage.getItem('theme') === 'dark') theme = 'dark';
  } catch (e) {}

  function syncToggle(t){
    var isDark = t === 'dark';
    toggleBtns.forEach(function(btn){
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    });
    if (dockThemeLabel) {
      dockThemeLabel.textContent = isDark ? 'light mode' : 'dark mode';
    }
  }

  function syncIcons(next){
    toggleBtns.forEach(function(btn){
      var icon = btn.querySelector('svg');
      if (!icon) return;
      if (window.gsap) gsap.set(icon, { rotation: next === 'dark' ? 180 : 0 });
      else icon.style.transform = next === 'dark' ? 'rotate(180deg)' : 'rotate(0deg)';
    });
  }

  function applyTheme(){
    root.setAttribute('data-theme', theme);
    syncToggle(theme);
    syncIcons(theme);
  }
  applyTheme();

  function handleThemeClick(){
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', theme); } catch (err) {}
    applyTheme();
  }

  toggleBtns.forEach(function(btn){
    btn.addEventListener('click', handleThemeClick);
  });

  // Floating bottom-right hamburger menu when scrolled down
  var isScrolled = false;
  var menuOpen = false;

  function setMenuOpen(open){
    if (!dockBtn || !dockMenu || open === menuOpen) return;
    menuOpen = open;
    dockMenu.inert = !open;
    if (!open && dockMenu.contains(document.activeElement)) dockBtn.focus({preventScroll:true});
    dockBtn.setAttribute('aria-expanded', String(open));
    dockBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (open) {
      dockMenu.hidden = false;
      dockMenu.querySelector('a').focus({preventScroll:true});
      if (!reduce && window.gsap) {
        gsap.fromTo(dockMenu, { opacity: 0, y: 10, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power3.out', overwrite: true });
      }
    } else if (!reduce && window.gsap) {
      gsap.to(dockMenu, {
        opacity: 0, y: 8, scale: 0.95, duration: 0.22, ease: 'power2.in', overwrite: true,
        onComplete: function(){ if (!menuOpen) dockMenu.hidden = true; }
      });
    } else {
      dockMenu.hidden = true;
    }
  }

  function syncNavOnScroll(){
    var nextScrolled = (window.scrollY || window.pageYOffset || 0) > 70;
    if (nextScrolled === isScrolled) return;
    isScrolled = nextScrolled;
    header.inert = isScrolled;
    dock.inert = !isScrolled;

    if (isScrolled) {
      if (header) header.classList.add('is-hidden');
      if (dock) dock.classList.add('is-visible');
      if (!reduce && window.gsap) {
        if (header) gsap.to(header, { y: -24, opacity: 0, duration: 0.42, ease: 'power3.out', overwrite: 'auto' });
        if (dockBtn) gsap.to(dockBtn, { y: 0, scale: 1, opacity: 1, duration: 0.48, ease: 'power3.out', overwrite: 'auto' });
      } else {
        if (header) header.style.opacity = '0';
        if (dockBtn) { dockBtn.style.opacity = '1'; dockBtn.style.transform = 'none'; }
      }
    } else {
      setMenuOpen(false);
      if (header) header.classList.remove('is-hidden');
      if (!reduce && window.gsap) {
        if (dockBtn) {
          gsap.to(dockBtn, {
            y: 14, scale: 0.86, opacity: 0, duration: 0.3, ease: 'power2.in', overwrite: 'auto',
            onComplete: function(){ if (!isScrolled && dock) dock.classList.remove('is-visible'); }
          });
        }
        if (header) gsap.to(header, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      } else {
        if (dock) dock.classList.remove('is-visible');
        if (dockBtn) dockBtn.style.opacity = '0';
        if (header) header.style.opacity = '1';
      }
    }
  }

  if (dockBtn && dockMenu) {
    dockBtn.addEventListener('click', function(){ setMenuOpen(!menuOpen); });
    dockMenu.addEventListener('click', function(e){
      if (e.target && e.target.closest && e.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('click', function(e){
      if (menuOpen && dock && !dock.contains(e.target)) setMenuOpen(false);
    });
    dock.addEventListener('focusout', function(e){
      if (menuOpen && e.relatedTarget && !dock.contains(e.relatedTarget)) setMenuOpen(false);
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    });
  }

  addEventListener('scroll', syncNavOnScroll, { passive: true });
  syncNavOnScroll();

  if (reduce || !window.gsap || !window.Lenis) return;


  var lenis = new Lenis({ lerp: 0.15 });
  lenis.on('scroll', function(){

    syncNavOnScroll();
  });
  gsap.ticker.add(function(t){ lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);

  function enter(){
    lenis.resize();
    lenis.scrollTo(0, { immediate: true });
    setMenuOpen(false);
    syncNavOnScroll();
  }
  window.__onRoute = enter;
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (!entry.isIntersecting) return;
        entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      });
    });
    document.querySelectorAll('.k:not(.k1)').forEach(function(card){ observer.observe(card); });
  }
  enter();
})();
