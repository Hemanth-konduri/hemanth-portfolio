(function(){
  var titles={home:'hemanth konduri · software developer',work:'work · hemanth konduri',about:'about · hemanth konduri',resume:'resume · hemanth konduri'};
  var views=[].slice.call(document.querySelectorAll('.view')),links=[].slice.call(document.querySelectorAll('nav a, .dock-menu a'));
  var P={
   turno:{t:'turno, a booking & queue saas',k:'saas platform',y:'2026',r:'full-stack developer',tl:'Next.js, NestJS, TypeScript, PostgreSQL, Socket.IO, GSAP',live:'https://turno-three-ecru.vercel.app/',code:'https://github.com/Hemanth-konduri/turno',l:'A multi-tenant appointment, live queue and membership platform for service businesses.',d:'Turno powers salons, clinics and gyms with dedicated management portals alongside a consumer discovery and booking experience. Built as a multi-tenant monorepo with PostgreSQL row-level security, real-time queue updates, waitlist offers, custom business subdomains and WebAuthn passkey auth.',b:'Local service businesses often juggle disconnected tools for bookings, walk-in queues, staff schedules and payments.',o:'Architected a Next.js and NestJS monorepo using PostgreSQL 16 RBAC + RLS, pg-boss background jobs, Socket.IO live queues and Razorpay webhooks.',m:'Unified tenant-isolated portals and instant consumer booking in one scalable SaaS.'},
   qbowl:{t:'the q bowl, a cloud kitchen platform',k:'e-commerce platform',y:'2026',r:'full-stack developer',tl:'Next.js, TypeScript, Drizzle ORM, PostgreSQL, Supabase, Leaflet',live:'https://the-q-bowl-qjcg.vercel.app/',code:'https://github.com/Hemanth-konduri/the-q-bowl',l:'An end-to-end food ordering and meal subscription platform built for a cloud kitchen.',d:'The Q Bowl brings customer ordering, meal subscriptions, delivery partner workflows and kitchen administration into a single platform. Customers browse macro-detailed bowls and pin GPS delivery locations within a 15km Leaflet zone while riders verify handoffs with QR scanning.',b:'Single-brand cloud kitchens need custom subscriptions, zone-checked delivery and rider handoff without high marketplace fees.',o:'Built customer storefronts, delivery partner views and an admin console backed by Drizzle ORM, PostgreSQL, Supabase Storage, Razorpay and QR verification.',m:'Streamlined kitchen-to-doorstep operations with real-time order tracking and automated billing.'},
   breev:{t:'breev, a realtime chat & calling app',k:'web & mobile app',y:'2026',r:'full-stack developer',tl:'React, TypeScript, Socket.IO, Express, PostgreSQL, Capacitor',live:'https://breev-chat.vercel.app/',code:'https://github.com/Hemanth-konduri/breev',l:'A full-featured messaging app with voice/video calling and digital letters for special people.',d:'Breev combines real-time messaging and group voice/video calls with a personal space to write and send keepsake digital letters. It includes audio noise suppression, call history, push notifications, S3-compatible media storage and native Android/iOS packaging via Capacitor.',b:'Everyday chat apps optimize for speed alone and lack a thoughtful way to share meaningful long-form messages alongside live calls.',o:'Engineered a React, Express and Socket.IO stack with Drizzle ORM, PostgreSQL, Web Audio noise suppression, jsPDF exports and Capacitor v8 mobile targets.',m:'Delivers low-latency messaging, clear voice calls and printable keepsake letters across web and mobile.'},
   awwwards:{t:'zentry showcase, an interactive web experience',k:'interactive showcase',y:'2025',r:'frontend & motion developer',tl:'React, Vite, Tailwind CSS, GSAP, Express, Nodemailer',live:'https://awwwards-pi-six.vercel.app/',code:'https://github.com/Hemanth-konduri/awwwards',l:'An Awwwards-inspired metagame landing page with scroll-scrubbed video masks and 3D tilt cards.',d:'Inspired by Zentry’s play-economy universe, the site opens with full-viewport hero videos framed inside a scroll-scrubbed polygonal clip-path and a hover-to-cycle mini video preview. Alternating obsidian and lavender sections showcase a 3D perspective bento grid, animated title reveals, a toggleable audio equalizer navbar and a working contact transmission backend.',b:'Recreating Awwwards-grade scroll choreography and responsive video transitions without dropping frames.',o:'Combined React and Tailwind CSS with GSAP ScrollTrigger timelines, mouse-driven 3D BentoTilt cards, custom clip-path masks and an Express/Nodemailer endpoint.',m:'Smooth 60fps scroll choreography with interactive audio, live UTC status bar and transmission form.'},
   expense:{t:'spendsmart, an expense tracker',k:'web app',y:'2025',r:'full-stack developer',tl:'HTML, CSS, JavaScript, Express, MongoDB, Mongoose',live:'https://expense-tracker-pi-bay-99.vercel.app/',code:'https://github.com/Hemanth-konduri/expense-tracker',l:'A clean personal expense tracker for logging daily spending and monitoring budgets.',d:'SpendSmart pairs a zero-framework vanilla HTML, CSS and JavaScript interface with a lightweight Express and MongoDB API. Users can record, categorize and review everyday transactions quickly without spreadsheet overhead.',b:'Most budgeting tools feel cluttered for quick daily expense logging.',o:'Built a responsive vanilla JS client connected to a Mongoose-backed Express REST service with CORS and environment configuration.',m:'Fast, distraction-free entry and persistent expense history across sessions.'},
   folio:{t:'hemanth konduri, developer portfolio',k:'portfolio website',y:'2026',r:'designer & developer',tl:'Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis',live:'https://hemanthkonduri-gules.vercel.app/',code:'https://github.com/Hemanth-konduri/hemanthkonduri',l:'An editorial Swiss-inspired portfolio with deep green surfaces, marquees and an interactive web CV.',d:'Built with Next.js App Router, GSAP ScrollTrigger and Lenis smooth scrolling, this portfolio contrasts warm off-white hero typography with deep forest-green case study bands. It includes filterable project archives, an interactive resume view, proof-of-learning pinboards and a Neon Postgres contact workflow.',b:'Balancing expressive motion, oversized editorial typography and structured engineering case studies in one cohesive site.',o:'Implemented custom Framer Motion and GSAP timelines, Lenis scrolling, Neon serverless Postgres storage and Nodemailer contact handling.',m:'Cohesive multi-page developer showcase with smooth transitions and printable resume support.'}
  };
  var order=Object.keys(P);
  var I={
   turno:[
    'assets/images/turno-01-home.png',
    'assets/images/turno-02-live.png',
    'assets/images/turno-03-business.png',
    'assets/images/turno-04-tools.png'
   ],
   qbowl:[
    'assets/images/qbowl-01-hero.png',
    'assets/images/qbowl-02-storefront.png',
    'assets/images/qbowl-03-menu.png',
    'assets/images/qbowl-04-onboarding.png'
   ],
   breev:[
    'assets/images/breev-01-home.png',
    'assets/images/breev-02-chat.png',
    'assets/images/breev-03-login.png'
   ],
   awwwards:[
    'assets/images/awwwards-01-hero.png',
    'assets/images/awwwards-02-features.png',
    'assets/images/awwwards-03-story.png',
    'assets/images/awwwards-04-footer.png'
   ],
   expense:[
    'assets/images/expense-01-dashboard.png'
   ],
   folio:[
    'assets/images/old-folio.png'
   ]
  };
  function photo(s){
    var src=Array.isArray(I[s])?I[s][0]:I[s];
    return '<img src="'+src+'" alt="'+P[s].t+'" loading="lazy">';
  }
  function bento(s){
    var imgs=I[s]||[],n=imgs.length;
    if(!n)return '';
    return '<div data-project="'+s+'" class="bento bento-'+Math.min(n,4)+'">'+
     imgs.slice(0,4).map(function(src,i){
       return '<div class="shot b'+(i+1)+'"><img src="'+src+'" alt="'+P[s].t+' screenshot '+(i+1)+'" loading="lazy"></div>';
     }).join('')+
    '</div>';
  }

  var featured = document.querySelector('.kards');
  order.slice(0,4).forEach(function(s,i){
    var p = P[s];
    var card = document.createElement('a');
    card.className = 'k k'+(i+1);
    card.href = '#project-'+s;
    card.innerHTML = '<svg class="star cstar" viewBox="0 0 100 100" aria-hidden="true"><use href="#s"/></svg>'+
      '<div class="shape">'+photo(s)+'</div><h3>'+p.t.split(',')[0]+'</h3><p>'+p.k+' &middot; '+p.y+'</p>';
    featured.appendChild(card);
  });

  function render(s){
    var p=P[s],n=order[(order.indexOf(s)+1)%order.length];
    function row(a,b){return '<div><dt>'+a+'</dt><dd>'+b+'</dd></div>';}
    document.querySelector('.pj').innerHTML='<a class="btn" href="#work">back to work</a><h1><span><i>'+p.t+'</i></span></h1>'+
     '<div class="pj-head"><p class="lede">'+p.l+'</p><div class="pj-actions"><a class="btn" href="'+p.live+'" target="_blank" rel="noopener">live site &#8599;</a><a class="btn" href="'+p.code+'" target="_blank" rel="noopener">source &#8599;</a></div></div>'+
     bento(s)+
     '<div class="pj-desc"><span class="pj-label mono">overview</span><p>'+p.d+'</p></div>'+
     '<dl class="facts">'+row('challenge',p.b)+row('approach',p.o)+row('outcome',p.m)+
     row('stack',p.tl)+row('role',p.r)+row('type',p.k+' &middot; '+p.y)+'</dl>'+
     '<a class="next" href="#project-'+n+'"><span class="nx">next project</span><span class="nt">'+P[n].t+'</span></a>';
  }
  [].forEach.call(document.querySelectorAll('[data-view="work"] .card'),function(c,i){var s=order[i],img=c.querySelector('img'),src=Array.isArray(I[s])?I[s][0]:I[s];c.setAttribute('href','#project-'+s);if(img){img.src=src;img.alt=P[s].t;}c.querySelector('h3').textContent=P[s].t;c.querySelector('p').textContent=P[s].k+', '+P[s].y;});
  function route(){
    var h=location.hash.slice(1),n=h,s=null;
    if(h.indexOf('project-')===0&&P[h.slice(8)]){s=h.slice(8);n='project';}
    else if(h!=='work'&&h!=='about'&&h!=='resume')n='home';
    if(s)render(s);
    views.forEach(function(v){v.hidden=v.getAttribute('data-view')!==n;});
    var cur=n==='project'?'work':n;
    links.forEach(function(a){if(a.getAttribute('href')==='#'+cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    document.title=s?P[s].t+' · hemanth konduri':titles[n];window.__view=n;window.scrollTo(0,0);
    if(window.__onRoute)window.__onRoute(n);
  }
  addEventListener('hashchange',route);route();
})();
