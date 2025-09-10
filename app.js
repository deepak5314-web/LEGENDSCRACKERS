// app.js - simple interactivity and "JSS" (JS) logic
document.addEventListener('DOMContentLoaded', function(){
  const mobile = '7976082629';
  const countryCode = '91';
  const whatsappBtn = document.getElementById('whatsappBtn');
  const mentorMobileEl = document.getElementById('mentorMobile');
  mentorMobileEl.textContent = mobile;
  whatsappBtn.href = `https://wa.me/${countryCode}${mobile}`;

  // Simple contact form handler (no backend) - show a quick confirmation
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value || 'Aspirant';
    alert('Thanks, ' + name + '! Your message has been noted. The mentor will reach out if needed.');
    contactForm.reset();
  });

  // Join button scroll to contact
  document.getElementById('joinBtn').addEventListener('click', function(){
    document.getElementById('contact')?.scrollIntoView({behavior:'smooth'});
  });
});