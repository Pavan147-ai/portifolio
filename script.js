document.getElementById('year').textContent = new Date().getFullYear();

  // mobile nav mirrors desktop nav links
  const mnav = document.getElementById('mnav');
  document.querySelectorAll('nav ul li a').forEach(a=>{
    const clone = a.cloneNode(true);
    clone.style.fontFamily = "'IBM Plex Mono', monospace";
    clone.style.fontSize = "13px";
    clone.style.color = "#8CA0BE";
    clone.style.textTransform = "uppercase";
    clone.addEventListener('click', ()=> mnav.style.display = 'none');
    mnav.appendChild(clone);
  });
  document.querySelector('.navtoggle').addEventListener('click', ()=>{
    mnav.style.display = (mnav.style.display === 'flex') ? 'none' : 'flex';
  });

  // boot sequence in the terminal
  const lines = [
    'booting profile://k-pavan-kumar ...',
    '<span class="ok">[OK]</span> loading identity  <span class="path">→ IT Support Engineer</span>',
    '<span class="ok">[OK]</span> mounting skills    <span class="path">→ networking / troubleshooting / web</span>',
    '<span class="ok">[OK]</span> linking experience <span class="path">→ Gladxe, Bangalore</span>',
    '<span class="ok">[OK]</span> checking education <span class="path">→ B.Tech (AI), 2026</span>',
    'system ready. all services nominal.'
  ];

  const termBody = document.getElementById('termBody');
  let delay = 0;
  lines.forEach((line, i)=>{
    const el = document.createElement('div');
    el.className = 'term-line';
    el.innerHTML = line;
    el.style.animationDelay = delay + 'ms';
    termBody.appendChild(el);
    delay += 380;
  });
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  setTimeout(()=> termBody.appendChild(cursor), delay);

  // reveal-on-scroll for section content
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.transition = 'opacity .6s ease, transform .6s ease';
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold:0.12 });

  document.querySelectorAll('.skill-node, .ticket, .project-card, .edu-card, .cert-item').forEach(el=>{
    el.style.opacity = 0;
    el.style.transform = 'translateY(16px)';
    observer.observe(el);
  });
