// Basic interactions: theme toggle, scroll animations, contact handler, year
document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const body = document.body;
  // Load theme
  if(localStorage.getItem('theme')==='dark') body.classList.add('dark');
  toggle.addEventListener('click', ()=>{
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
  });

  // Simple scroll reveal
  const els = document.querySelectorAll('.card, .project, .skill, .stat, .hero-inner');
  function reveal(){
    els.forEach((el,i)=>{
      const r = el.getBoundingClientRect();
      if(r.top < window.innerHeight - 60){
        el.classList.add('visible');
        el.setAttribute('data-animate','true');
      }
    });
  }
  window.addEventListener('scroll', reveal);
  reveal();

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

});

function handleContact(e){
  e.preventDefault();
  const f = e.target;
  // For now just show a friendly message — replace with real endpoint if needed
  alert('Thanks, ' + (f.name.value || 'there') + '! Message received (demo).');
  f.reset();
}
