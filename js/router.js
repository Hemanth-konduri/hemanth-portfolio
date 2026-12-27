(function(){
  var titles={home:document.title,work:'work · hemanth konduri',about:'about · hemanth konduri',resume:'resume · hemanth konduri'};
  var views=[].slice.call(document.querySelectorAll('.view')),links=[].slice.call(document.querySelectorAll('nav a, .dock-menu a'));
  var P={
   turno:{t:'turno, a booking & queue saas',k:'saas platform',y:'2026',r:'full-stack developer',tl:'Next.js, NestJS, TypeScript, PostgreSQL, Socket.IO, GSAP',live:'https://turno-three-ecru.vercel.app/',code:'https://github.com/Hemanth-konduri/turno',l:'A multi-tenant appointment, live queue and membership platform for service businesses.',d:'Turno powers salons, clinics and gyms with dedicated management portals alongside a consumer discovery and booking experience. Built as a multi-tenant monorepo with PostgreSQL row-level security, real-time queue updates, waitlist offers, custom business subdomains and WebAuthn passkey auth.',b:'Local service businesses often juggle disconnected tools for bookings, walk-in queues, staff schedules and payments.',o:'Architected a Next.js and NestJS monorepo using PostgreSQL 16 RBAC + RLS, pg-boss background jobs, Socket.IO live queues and Razorpay webhooks.',m:'Unified tenant-isolated portals and instant consumer booking in one scalable SaaS.'},
   qbowl:{t:'the q bowl, a cloud kitchen platform',k:'e-commerce platform',y:'2026',r:'full-stack developer',tl:'Next.js, TypeScript, Drizzle ORM, PostgreSQL, Supabase, Leaflet',live:'https://the-q-bowl-qjcg.vercel.app/',code:'https://github.com/Hemanth-konduri/the-q-bowl',l:'An end-to-end food ordering and meal subscription platform built for a cloud kitchen.',d:'The Q Bowl brings customer ordering, meal subscriptions, delivery partner workflows and kitchen administration into a single platform. Customers browse macro-detailed bowls and pin GPS delivery locations within a 15km Leaflet zone while riders verify handoffs with QR scanning.',b:'Single-brand cloud kitchens need custom subscriptions, zone-checked delivery and rider handoff without high marketplace fees.',o:'Built customer storefronts, delivery partner views and an admin console backed by Drizzle ORM, PostgreSQL, Supabase Storage, Razorpay and QR verification.',m:'Streamlined kitchen-to-doorstep operations with real-time order tracking and automated billing.'},
   breev:{t:'breev, a realtime chat & calling app',k:'web & mobile app',y:'2026',r:'full-stack developer',tl:'React, TypeScript, Socket.IO, Express, PostgreSQL, Capacitor',live:'https://breev-chat.vercel.app/',code:'https://github.com/Hemanth-konduri/breev',l:'A full-featured messaging app with voice/video calling and digital letters for special people.',d:'Breev combines real-time messaging and group voice/video calls with a personal space to write and send keepsake digital letters. It includes audio noise suppression, call history, push notifications, S3-compatible media storage and native Android/iOS packaging via Capacitor.',b:'Everyday chat apps optimize for speed alone and lack a thoughtful way to share meaningful long-form messages alongside live calls.',o:'Engineered a React, Express and Socket.IO stack with Drizzle ORM, PostgreSQL, Web Audio noise suppression, jsPDF exports and Capacitor v8 mobile targets.',m:'Delivers low-latency messaging, clear voice calls and printable keepsake letters across web and mobile.'},
   "hr-portal":{"t":"hr portal, an employee management platform","k":"HR management platform","y":"2026","r":"full-stack developer","tl":"Next.js, React, Tailwind CSS, Recharts, Node.js, Express, MySQL, JWT","live":"https://hr-portal-wvzh.onrender.com/","code":"https://github.com/Hemanth-konduri/hr-portal","l":"A workspace for attendance, leave requests, payslips and performance reviews.","d":"Employees can check in, request leave and view payslips. Managers can review attendance trends, approve requests and track performance in a separate dashboard. The dashboard images are illustrative mockups with sample data.","b":"Employees need access to their own records while managers need a team-wide view of attendance and pending requests.","o":"Built separate employee and admin views with Next.js and Recharts, backed by an Express API, JWT authentication and MySQL.","m":"Visitors can explore both roles using read-only demo accounts without changing employee records."},
   awwwards:{t:'zentry showcase, an interactive web experience',k:'interactive showcase',y:'2025',r:'frontend & motion developer',tl:'React, Vite, Tailwind CSS, GSAP, Express, Nodemailer',live:'https://awwwards-pi-six.vercel.app/',code:'https://github.com/Hemanth-konduri/awwwards',l:'An Awwwards-inspired metagame landing page with scroll-scrubbed video masks and 3D tilt cards.',d:'Inspired by Zentry’s play-economy universe, the site opens with full-viewport hero videos framed inside a scroll-scrubbed polygonal clip-path and a hover-to-cycle mini video preview. Alternating obsidian and lavender sections showcase a 3D perspective bento grid, animated title reveals, a toggleable audio equalizer navbar and a working contact transmission backend.',b:'Recreating Awwwards-grade scroll choreography and responsive video transitions without dropping frames.',o:'Combined React and Tailwind CSS with GSAP ScrollTrigger timelines, mouse-driven 3D BentoTilt cards, custom clip-path masks and an Express/Nodemailer endpoint.',m:'Smooth 60fps scroll choreography with interactive audio, live UTC status bar and transmission form.'},
   expense:{t:'spendsmart, an expense tracker',k:'web app',y:'2025',r:'full-stack developer',tl:'HTML, CSS, JavaScript, Express, MongoDB, Mongoose',live:'https://expense-tracker-pi-bay-99.vercel.app/',code:'https://github.com/Hemanth-konduri/expense-tracker',l:'A clean personal expense tracker for logging daily spending and monitoring budgets.',d:'SpendSmart pairs a zero-framework vanilla HTML, CSS and JavaScript interface with a lightweight Express and MongoDB API. Users can record, categorize and review everyday transactions quickly without spreadsheet overhead.',b:'Most budgeting tools feel cluttered for quick daily expense logging.',o:'Built a responsive vanilla JS client connected to a Mongoose-backed Express REST service with CORS and environment configuration.',m:'Fast, distraction-free entry and persistent expense history across sessions.'},
   folio:{t:'hemanth konduri, developer portfolio',k:'portfolio website',y:'2026',r:'designer & developer',tl:'Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis',live:'https://hemanthkonduri-gules.vercel.app/',code:'https://github.com/Hemanth-konduri/hemanthkonduri',l:'An editorial Swiss-inspired portfolio with deep green surfaces, marquees and an interactive web CV.',d:'Built with Next.js App Router, GSAP ScrollTrigger and Lenis smooth scrolling, this portfolio contrasts warm off-white hero typography with deep forest-green case study bands. It includes filterable project archives, an interactive resume view, proof-of-learning pinboards and a Neon Postgres contact workflow.',b:'Balancing expressive motion, oversized editorial typography and structured engineering case studies in one cohesive site.',o:'Implemented custom Framer Motion and GSAP timelines, Lenis scrolling, Neon serverless Postgres storage and Nodemailer contact handling.',m:'Cohesive multi-page developer showcase with smooth transitions and printable resume support.'}
  };
  var order=Object.keys(P);
  var descriptions = {
    home: document.querySelector('meta[name="description"]').content,
    about: 'Meet Hemanth Konduri, a B.Tech CSE student at Godavari Global University and full-stack developer in Rajahmundry, India.',
    work: 'Explore Hemanth Konduri’s web development projects including Turno, The Q Bowl and Breev.',
    resume: 'Hemanth Konduri’s internship at Cognifyz Technologies, technical skills, education and downloadable résumé.'
  };
  var images = {
   turno:[
    ['turno-01-home', 2880, 2000, 'Turno appointment booking homepage'],
    ['turno-02-live', 2880, 1494, 'Turno live queue and wait time'],
    ['turno-03-business', 2880, 1580, 'Turno booking and queue management for businesses'],
    ['turno-04-tools', 2880, 1630, 'Turno business tools']
   ],
   qbowl:[
    ['qbowl-01-hero', 1902, 1027, 'The Q Bowl homepage'],
    ['qbowl-02-storefront', 1893, 1017, 'Online ordering storefront'],
    ['qbowl-03-menu', 1907, 926, 'Food menu and bowl options'],
    ['qbowl-04-onboarding', 1907, 1037, 'The Q Bowl onboarding']
   ],
   breev:[
    ['breev-01-home', 1882, 998, 'Breev messaging homepage'],
    ['breev-02-chat', 1723, 913, 'Breev conversation screen'],
    ['breev-03-login', 1877, 987, 'Breev sign-in screen']
   ],
   "hr-portal":[["hr-01-overview",1713,918,"Overview with sample payroll, attendance and leave charts"],["hr-02-attendance",1713,918,"Attendance dashboard with a sample seven-day trend"],["hr-03-performance",1723,913,"Sample performance reviews and rating distribution"],["hr-04-login",1886,1017,"HR Portal sign-in with admin and employee demo options"]],
   awwwards:[
    ['awwwards-01-hero', 1863, 1022, 'Zentry showcase opening screen'],
    ['awwwards-02-features', 1870, 1010, 'Interactive feature cards'],
    ['awwwards-03-story', 1882, 982, 'Zentry story section'],
    ['awwwards-04-footer', 1882, 1017, 'Zentry footer']
   ],
   expense:[
    ['expense-01-dashboard', 1713, 918, 'SpendSmart expense dashboard']
   ],
   folio:[
    ['old-folio', 1882, 1011, 'Previous portfolio homepage']
   ]
  };
  function photo(s,index){
    var [name,width,height,alt] = images[s][index];
    var path = 'assets/images/'+name+'-';
    var sizes = ['90vw','(max-width:760px) 85vw, 60vw','(max-width:760px) 50vw, 38vw','35vw'][index];
    var sources = path+'640.webp 640w, '+path+'1200.webp 1200w, '+path+'1920.webp '+Math.min(width,1920)+'w';
    return '<img src="'+path+'640.webp" srcset="'+sources+'" sizes="'+sizes+'" width="'+width+'" height="'+height+
      '" alt="'+alt+'" decoding="async" loading="'+(index?'lazy':'eager')+'">';
  }
  function bento(s){
    return '<div data-project="'+s+'" class="bento bento-'+images[s].length+'">'+
      images[s].map(function(_,i){
        return '<div class="shot b'+(i+1)+'">'+photo(s,i)+'</div>';
      }).join('')+'</div>';
  }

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
  document.querySelector('.skip').addEventListener('click',function(event){
    event.preventDefault();
    document.getElementById('top').focus({preventScroll:true});
  });
  function route(event){
    var h=location.hash.slice(1),n=h,s=null;
    if(h.indexOf('project-')===0 && order.includes(h.slice(8))){s=h.slice(8);n='project';}
    else if(h!=='work'&&h!=='about'&&h!=='resume')n='home';
    if(s)render(s);
    views.forEach(function(v){v.hidden=v.getAttribute('data-view')!==n;});
    var cur=n==='project'?'work':n;
    links.forEach(function(a){if(a.getAttribute('href')==='#'+cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    document.title=s?P[s].t+' · hemanth konduri':titles[n];window.__view=n;window.scrollTo(0,0);
    document.querySelector('meta[name="description"]').content=s?P[s].l:descriptions[n];
    if(event){
      var heading=document.querySelector('.view:not([hidden]) h1');
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
    if(window.__onRoute)window.__onRoute(n);
  }
  addEventListener('hashchange',route);route();
})();
