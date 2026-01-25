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
  const name = (f.name && f.name.value) ? f.name.value.trim() : '';
  const email = (f.email && f.email.value) ? f.email.value.trim() : '';
  const message = (f.message && f.message.value) ? f.message.value.trim() : '';

  if(!email){
    showNotification('Please enter your email so I can reply.', 'error');
    return;
  }

  if(!name || !message){
    showNotification('Please fill all fields.', 'error');
    return;
  }

  // Show loading state
  const btn = f.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending...';

  // Send via EmailJS
  const templateParams = {
    name: name,
    email: email,
    message: message,
    time: new Date().toLocaleString()
  };

  emailjs.send('service_8280n3a', 'template_dynirmz', templateParams)
    .then(function(response) {
      console.log('✓ Email sent successfully!', response);
      btn.disabled = false;
      btn.textContent = originalText;
      showNotification('✓ Message sent successfully! Thank you.', 'success');
      f.reset();
    }, function(error) {
      console.error('❌ EmailJS error:', error);
      btn.disabled = false;
      btn.textContent = originalText;
      showNotification('✗ Failed to send message. Please try again.', 'error');
    });
}

function showNotification(message, type){
  // Remove existing notification if any
  const existing = document.querySelector('.notification');
  if(existing) existing.remove();

  // Create notification element
  const notif = document.createElement('div');
  notif.className = `notification ${type}`;
  notif.textContent = message;
  notif.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
    color: white;
    border-radius: 4px;
    font-size: 14px;
    z-index: 9999;
    animation: slideIn 0.3s ease-in-out;
  `;

  document.body.appendChild(notif);

  // Auto remove after 4 seconds
  setTimeout(() => {
    notif.style.animation = 'slideOut 0.3s ease-in-out';
    setTimeout(() => notif.remove(), 300);
  }, 4000);
}

// Add animation styles
if(!document.querySelector('style[data-notifications]')){
  const style = document.createElement('style');
  style.setAttribute('data-notifications', 'true');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}
