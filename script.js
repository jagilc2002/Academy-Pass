/* =========================================
   ACADEMY PASS — JAVASCRIPT
   ========================================= */

// --- COUNTDOWN TIMER ---
// Fecha de cierre: Hoy a las 23:59:59 (Crea urgencia perpetua para hoy mismo)
(function initCountdown() {
  const pad = n => String(Math.max(0, n)).padStart(2, '0');

  function tick() {
    const now = new Date();
    const deadline = new Date();
    deadline.setHours(23, 59, 59, 999); // Siempre medianoche de hoy

    let diff = deadline - now;
    if (diff <= 0) {
      // Prevención por si la página se deja abierta en la madrugada
      deadline.setDate(deadline.getDate() + 1);
      deadline.setHours(23, 59, 59, 999);
      diff = deadline - now;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const days = document.getElementById('cd-days');
    const hours = document.getElementById('cd-hours');
    const mins = document.getElementById('cd-mins');
    const secs = document.getElementById('cd-secs');

    const navHours = document.getElementById('nav-cd-hours');
    const navMins = document.getElementById('nav-cd-mins');
    const navSecs = document.getElementById('nav-cd-secs');

    if (days) days.textContent = pad(d);
    if (hours) hours.textContent = pad(h);
    if (mins) mins.textContent = pad(m);
    if (secs) {
      // Animación suave al cambiar segundos
      if (secs.textContent !== pad(s)) {
        secs.style.transform = 'scale(1.15)';
        secs.style.transition = '0.15s ease';
        setTimeout(() => { secs.style.transform = ''; }, 150);
      }
      secs.textContent = pad(s);
    }

    if (navHours) navHours.textContent = pad(h);
    if (navMins) navMins.textContent = pad(m);
    if (navSecs) navSecs.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();


const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// --- HAMBURGER MENU ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close nav when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// --- SCROLL REVEAL ---
const revealElements = document.querySelectorAll(
  '.pilar-card, .op-card, .trend-sidebar, .trend-main, .comunidad-text, .comunidad-app, .gami-card, .bento-item, .uni-logos, .testimonial-card, .faq-sidebar, .faq-item, .faq-final-cta, .stat-item, .pricing-card'
);

revealElements.forEach((el, i) => {
  el.classList.add('reveal');
  const delayClass = `reveal-delay-${(i % 5) + 1}`;
  el.classList.add(delayClass);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// --- ANIMATED COUNTERS ---
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString('es-ES');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString('es-ES');
    }
  }, 16);
}

const statSection = document.getElementById('stats-section');
let countersStarted = false;

const statObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
    });
    statObserver.disconnect();
  }
}, { threshold: 0.3 });

if (statSection) statObserver.observe(statSection);

// --- CHAT APP SIMULATION ---
const channels = document.querySelectorAll('.channel');
const chatTitle = document.getElementById('chat-title');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');

if (channels.length > 0 && chatForm && chatMessages) {
  const initialChatMessagesHTML = chatMessages.innerHTML;

  channels.forEach(channel => {
    channel.addEventListener('click', () => {
      channels.forEach(c => c.classList.remove('active'));
      channel.classList.add('active');

      let name = channel.textContent.replace('#', '').replace(/\d+$/, '').trim();
      chatTitle.textContent = name;
      if (chatInput) chatInput.placeholder = `Escribir mensaje...`;

      if (name === 'general') {
        chatMessages.innerHTML = initialChatMessagesHTML;
      } else if (name === 'convocatorias-nuevas') {
        chatMessages.innerHTML = `
          <div class="msg">
            <div class="avatar bg-green" style="background:#10b981;">L</div>
            <div class="msg-content">
              <div class="msg-author">Laura_Admin <span class="time">Hoy a las 08:15</span></div>
              <div class="msg-text">¡Atención comunidad! 📢 Se acaba de publicar la beca Eiffel para Francia. Cubre todo y dan un estipendio mensual súper alto. Revisen el link en la plataforma.</div>
            </div>
          </div>
          <div class="msg">
            <div class="avatar bg-blue" style="background:#3b82f6;">J</div>
            <div class="msg-content">
              <div class="msg-author">JuanPablo_99 <span class="time">Hoy a las 08:30</span></div>
              <div class="msg-text">Gracias Laura! Justo la estaba esperando para mi máster en Ingeniería. ¡A preparar esos papeles! 📝</div>
            </div>
          </div>
        `;
      } else if (name === 'feedback-ensayos') {
        chatMessages.innerHTML = `
          <div class="msg">
            <div class="avatar bg-purple" style="background:#8b5cf6;">S</div>
            <div class="msg-content">
              <div class="msg-author">Sofia_Writer <span class="time">Ayer a las 19:40</span></div>
              <div class="msg-text">Hola chicos, acabo de subir mi primer borrador de la carta de motivación. Siento que el gancho inicial está un poco débil. ¿Alguien podría darle una leída? 🙏</div>
            </div>
          </div>
          <div class="msg">
            <div class="avatar bg-orange" style="background:#f59e0b;">O</div>
            <div class="msg-content">
              <div class="msg-author">Mentor_OMAR LLERENA <span class="time">Hoy a las 10:05</span></div>
              <div class="msg-text">¡Claro Sofía! Recuerda enfocarte en el "por qué" desde la primera línea. Te dejé comentarios en el documento. ¡Vas por buen camino! 🎯</div>
            </div>
          </div>
        `;
      } else if (name === 'destino-españa') {
        chatMessages.innerHTML = `
          <div class="msg">
            <div class="avatar bg-red" style="background:#ef4444;">C</div>
            <div class="msg-content">
              <div class="msg-author">Carlos_BCN <span class="time">Hace 2 horas</span></div>
              <div class="msg-text">Para los que aplican a la Fundación Carolina: Ojo con el formato del currículum, piden que sea estrictamente modelo Europass. ¡No lo envíen de otra forma! 🇪🇸</div>
            </div>
          </div>
          <div class="msg">
            <div class="avatar bg-teal" style="background:#14b8a6;">V</div>
            <div class="msg-content">
              <div class="msg-author">Valeria_M <span class="time">Hace 1 hora</span></div>
              <div class="msg-text">Uy, qué buen dato. Casi lo mando en formato Harvard. ¡Me salvaste la vida Carlos! 🙌</div>
            </div>
          </div>
        `;
      } else if (name === 'destino-alemania') {
        chatMessages.innerHTML = `
          <div class="msg">
            <div class="avatar bg-yellow" style="background:#eab308; color: #fff;">A</div>
            <div class="msg-content">
              <div class="msg-author">Andres_DAAD <span class="time">Ayer a las 14:20</span></div>
              <div class="msg-text">¿Alguien más aplicando al programa EPOS del DAAD? Tengo dudas sobre la legalización de los títulos universitarios. 🇩🇪</div>
            </div>
          </div>
          <div class="msg">
            <div class="avatar bg-blue" style="background:#3b82f6;">E</div>
            <div class="msg-content">
              <div class="msg-author">Elena_Berlín <span class="time">Hoy a las 09:12</span></div>
              <div class="msg-text">Yo gané el año pasado. Tienes que apostillarlo primero en la cancillería de tu país y luego llevarlo a la embajada alemana para las copias compulsadas. ¡Escríbeme por interno y te explico! 🍻</div>
            </div>
          </div>
        `;
      } else if (name === 'destino-canada') {
        chatMessages.innerHTML = `
          <div class="msg">
            <div class="avatar bg-indigo" style="background:#6366f1;">F</div>
            <div class="msg-content">
              <div class="msg-author">Fer_Toronto <span class="time">Hoy a las 11:30</span></div>
              <div class="msg-text">Acaban de confirmar que las becas de la Université de Montréal van a requerir un nivel B2 de francés comprobable. ¡Empiecen con Duolingo! 🇨🇦🥐</div>
            </div>
          </div>
          <div class="msg">
            <div class="avatar bg-pink" style="background:#ec4899;">M</div>
            <div class="msg-content">
              <div class="msg-author">Matias_Dev <span class="time">Justo ahora</span></div>
              <div class="msg-text">Por suerte estoy aplicando a BC! En Vancouver todo es inglés, pero igual toca preparar el IELTS. ¿Alguien tiene tips para el speaking? 🥶</div>
            </div>
          </div>
        `;
      } else {
        chatMessages.innerHTML = `
          <div class="msg">
            <div class="avatar bg-purple" style="background:#7c58ff;">A</div>
            <div class="msg-content">
              <div class="msg-author">Academy Pass <span class="time">Justo ahora</span></div>
              <div class="msg-text">Bienvenido al canal <strong>#${name}</strong>. Aquí puedes conectar con la comunidad. ¡Deja tu mensaje abajo! 👇</div>
            </div>
          </div>
        `;
      }
    });
  });

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    const newMsg = document.createElement('div');
    newMsg.className = 'msg';
    newMsg.innerHTML = `
      <div class="avatar bg-blue" style="background:#22c55e;">Tú</div>
      <div class="msg-content">
        <div class="msg-author">Tú (Futuro Becario) <span class="time">Justo ahora</span></div>
        <div class="msg-text">${text}</div>
      </div>
    `;

    chatMessages.appendChild(newMsg);
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
}

// --- FAQ ACCORDION ---
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(openItem => {
    openItem.classList.remove('open');
  });

  // Open clicked if it wasn't open
  if (!isOpen) item.classList.add('open');
}

// --- SMOOTH ANCHOR SCROLL ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// --- ACTIVE NAV LINK HIGHLIGHT ---
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.remove('active-link');
        if (a.getAttribute('href') === `#${id}`) {
          a.classList.add('active-link');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));

// --- PARALLAX HERO SHAPES ---
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const shape1 = document.querySelector('.shape-1');
  const shape2 = document.querySelector('.shape-2');
  if (shape1) shape1.style.transform = `translate(${scrollY * 0.05}px, ${scrollY * 0.08}px)`;
  if (shape2) shape2.style.transform = `translate(${-scrollY * 0.03}px, ${scrollY * 0.05}px)`;
}, { passive: true });

// --- CARD TILT EFFECT ---
document.querySelectorAll('.pilar-card, .pricing-card, .testimonial-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -5;
    const rotateY = ((x - cx) / cx) * 5;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

// On load
document.addEventListener('DOMContentLoaded', () => {
  console.log('🎓 Academy Pass — Landing page loaded');
});

// --- SWIPER — SCREENSHOT TESTIMONIALS ---
if (typeof Swiper !== 'undefined') {
  const testimSwiper = new Swiper('.testim-swiper', {
    effect: 'slide',
    grabCursor: true,
    centeredSlides: false,
    slidesPerView: 3,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      0: { slidesPerView: 1, spaceBetween: 12 },
      640: { slidesPerView: 2, spaceBetween: 16 },
      900: { slidesPerView: 3, spaceBetween: 24 },
    },
  });

  // Lightbox al hacer click
  document.querySelectorAll('.testim-swiper .swiper-slide').forEach(slide => {
    slide.addEventListener('click', () => {
      const img = slide.querySelector('img');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.className = 'lightbox-overlay';
      const imgClone = document.createElement('img');
      imgClone.src = img.src;
      imgClone.alt = img.alt;
      overlay.appendChild(imgClone);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';
      overlay.addEventListener('click', () => { overlay.remove(); document.body.style.overflow = ''; });
    });
  });
}
const openCheckout = document.getElementById("cta-pro");

const checkout = document.getElementById("checkout-modal");

const closeCheckout = document.getElementById("close-checkout");

openCheckout.addEventListener("click", function (e) {

  e.preventDefault();

  checkout.classList.add("active");

});

closeCheckout.addEventListener("click", function () {

  checkout.classList.remove("active");

});

checkout.addEventListener("click", function (e) {

  if (e.target === checkout) {

    checkout.classList.remove("active");

  }

});
document.getElementById("checkout-pay-btn").addEventListener("click", function () {

  const email = document.getElementById("email").value.trim();
  const email2 = document.getElementById("email2").value.trim();
  const fullname = document.getElementById("fullname").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const card = document.getElementById("cardnumber").value.trim();
  const expiry = document.getElementById("expiry").value.trim();
  const cvv = document.getElementById("cvv").value.trim();

  if (
    email === "" ||
    email2 === "" ||
    fullname === "" ||
    phone === "" ||
    card === "" ||
    expiry === "" ||
    cvv === ""
  ) {

    alert("Por favor completa todos los campos requeridos.");

    return;

  }

  if (email !== email2) {

    alert("Los correos electrónicos no coinciden.");

    return;

  }

  alert("Formulario válido. Aquí puedes continuar con Stripe o PayPal.");

});
const payCard = document.getElementById("pay-card");
const payPaypal = document.getElementById("pay-paypal");

const cardFields = document.getElementById("card-fields");
const paypalFields = document.getElementById("paypal-fields");

const paymentMsg = document.getElementById("payment-msg");

payCard.addEventListener("click", function () {

  payCard.classList.add("active");
  payPaypal.classList.remove("active");

  cardFields.style.display = "block";
  paypalFields.style.display = "none";

  paymentMsg.innerHTML = "El método de pago seleccionado es <strong>Débito / Crédito</strong>";

});

payPaypal.addEventListener("click", function () {

  payPaypal.classList.add("active");
  payCard.classList.remove("active");

  cardFields.style.display = "none";
  paypalFields.style.display = "block";

  paymentMsg.innerHTML = "El método de pago seleccionado es <strong>PayPal</strong>";

});
