// Script: Mobile menu toggle + smooth scroll + form UX
document.addEventListener('DOMContentLoaded', function(){
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');
  burger.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    if(navLinks.style.display === 'flex' || navLinks.style.display === 'block'){
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = window.innerWidth < 900 ? 'block' : 'flex';
    }
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile menu after click
        if(window.innerWidth < 900){
          navLinks.style.display = 'none';
          burger.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Simple form submit UX: show a quick message and allow default behaviour
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      // let default submission to Formspree happen, but show quick feedback
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      setTimeout(()=>{ btn.disabled = false; btn.textContent = 'Send Message'; }, 2500);
    });
  }

  // Responsive nav display fix on resize
  window.addEventListener('resize', function(){
    if(window.innerWidth >= 900){
      navLinks.style.display = 'flex';
    } else {
      navLinks.style.display = 'none';
    }
  });
});
