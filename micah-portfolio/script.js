const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>{nav.classList.toggle('open');menuToggle.textContent=nav.classList.contains('open')?'×':'☰';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.textContent='☰';}));
const themeToggle=document.getElementById('themeToggle');
themeToggle.addEventListener('click',()=>{document.body.classList.toggle('light');themeToggle.textContent=document.body.classList.contains('light')?'☾':'☼';});
document.getElementById('year').textContent=new Date().getFullYear();

// Reading progress indicator
const progress=document.getElementById('scrollProgress');
const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';};
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();

// Entrance motion that respects reduced-motion preferences
const revealTargets=document.querySelectorAll('.hero-copy,.hero-visual,.tile,.role-card,.project-card,.gallery-item,.timeline-item,.credential,.contact-card,.section-heading');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealTargets.forEach(el=>observer.observe(el));
}else{revealTargets.forEach(el=>el.classList.add('is-visible'));}

// Filterable gallery
const filterButtons=document.querySelectorAll('.filter-btn');
const galleryItems=document.querySelectorAll('.gallery-item');
filterButtons.forEach(btn=>btn.addEventListener('click',()=>{
 const filter=btn.dataset.filter;
 filterButtons.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 galleryItems.forEach(item=>{const show=filter==='all'||item.dataset.category===filter;item.hidden=!show;if(show){item.classList.remove('is-visible');requestAnimationFrame(()=>item.classList.add('is-visible'));}});
}));

// Accessible image viewer for both project images and gallery photographs
const lightbox=document.getElementById('lightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxCaption=document.getElementById('lightboxCaption');
function openLightbox(src,alt){lightboxImage.src=src;lightboxImage.alt=alt||'Expanded portfolio photo';lightboxCaption.textContent=alt||'';lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('lightboxClose').focus();}
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>openLightbox(item.dataset.full,item.querySelector('img').alt)));
document.querySelectorAll('.project-image img').forEach(img=>{img.tabIndex=0;img.style.cursor='zoom-in';img.addEventListener('click',()=>openLightbox(img.src,img.alt));img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLightbox(img.src,img.alt);}});});
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.src='';document.body.style.overflow='';}
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lightbox.classList.contains('open'))closeLightbox();});

// Small pointer-responsive glow on desktop only; no effect on touch devices.
if(window.matchMedia('(pointer:fine)').matches){document.addEventListener('pointermove',e=>{document.documentElement.style.setProperty('--pointer-x',e.clientX+'px');document.documentElement.style.setProperty('--pointer-y',e.clientY+'px');},{passive:true});}
