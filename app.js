/* 
  SHASHWATH PORTFOLIO JAVASCRIPT
  Palette: #DCC3AA (Beige Background) | #541A1A (Maroon Dark Contrast)
  - Neural Canvas Background Animation (Subtle maroon constellation)
  - Skill Filtering
  - Project Detail Modals
  - Mobile Menu Toggle & Smooth Scroll
  - Contact Form Interaction
*/

document.addEventListener('DOMContentLoaded', () => {
  initNeuralCanvas();
  initMobileNav();
  initSkillsFilter();
  initContactForm();
  document.getElementById('year-span').textContent = new Date().getFullYear();
});

/* ==========================================================
   1. NEURAL PARTICLE CANVAS BACKGROUND
   ========================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor(width * 0.04), 65);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.4 + 0.2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(84, 26, 26, ${0.15 * (1 - dist / 140)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(84, 26, 26, ${p.alpha})`;
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#541A1A';
      ctx.fill();

      // Update positions
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* ==========================================================
   2. MOBILE NAV & SMOOTH SCROLLING
   ========================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const links = document.getElementById('nav-links');
  const navLinkElems = document.querySelectorAll('.nav-link');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('active');
    });

    navLinkElems.forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('active');
      });
    });
  }

  // Active section scroll indicator
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinkElems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================
   3. SKILLS CATEGORY FILTER
   ========================================================== */
function initSkillsFilter() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          setTimeout(() => card.style.opacity = '1', 50);
        } else {
          card.style.opacity = '0';
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================
   4. PROJECT MODAL POPUPS
   ========================================================== */
const projectDetails = {
  stock: {
    title: "Stock Market Price Prediction using Machine Learning",
    subtitle: "Financial Forecasting & Algorithmic Trading Analytics",
    icon: "ph-trend-up",
    overview: "Developed a predictive financial modeling framework designed to analyze live stock market streams and historical price trends. By engineering moving averages and technical indicators, the model achieves high accuracy in short-term price trend estimation.",
    techStack: ["Python", "Scikit-Learn", "Pandas", "Matplotlib", "Yahoo Finance API", "NumPy"],
    features: [
      "Real-time market data ingestion and automated data cleaning",
      "Feature engineering including RSI, MACD, and Exponential Moving Averages",
      "Model training using Random Forest & Support Vector Regressors",
      "Interactive data visualization interface to visualize real-time vs predicted prices"
    ]
  },
  invigilator: {
    title: "AI-Based Virtual Invigilator System",
    subtitle: "Automated Computer Vision Exam Proctoring Platform",
    icon: "ph-shield-check",
    overview: "An automated real-time proctoring solution engineered to enforce academic integrity during online assessments. The system processes camera and microphone feeds simultaneously to flag unauthorized behaviors automatically.",
    techStack: ["Python", "OpenCV", "Dlib / MediaPipe", "Face Recognition", "PyAudio", "Tkinter"],
    features: [
      "Multi-face detection & biometric verification",
      "Real-time head pose estimation & gaze tracking to detect eye movements",
      "Secondary object detection (e.g. mobile phones, books, unauthorized gadgets)",
      "Background noise & audio frequency anomaly tracking",
      "Automated timestamped violation reporting log"
    ]
  },
  caption: {
    title: "Deep Learning-Based Image Captioning Model",
    subtitle: "Multi-Modal Neural Network Architecture (CNN + RNN/LSTM)",
    icon: "ph-image-square",
    overview: "Built an advanced computer vision and natural language processing hybrid model that generates natural english textual descriptions for uploaded image inputs.",
    techStack: ["Python", "TensorFlow / Keras", "InceptionV3", "LSTM", "NLTK", "Flask"],
    features: [
      "Image feature vector extraction using pre-trained InceptionV3 CNN",
      "Text tokenization, vocabulary embedding, and padding pipeline",
      "LSTM decoder network for sequential word-by-word sentence construction",
      "Beam Search algorithm implementation to select optimal caption candidates",
      "Evaluated using BLEU score metrics on benchmark image-caption datasets"
    ]
  }
};

function openProjectModal(key) {
  const data = projectDetails[key];
  if (!data) return;

  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');

  const tagsHtml = data.techStack.map(t => `<span class="project-tag">${t}</span>`).join(' ');
  const featuresHtml = data.features.map(f => `<li style="margin-bottom: 0.6rem; color: #541A1A; display: flex; align-items: flex-start; gap: 0.6rem;"><i class="ph-bold ph-check-circle" style="color: #541A1A; margin-top: 3px;"></i> <span>${f}</span></li>`).join('');

  modalContent.innerHTML = `
    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
      <div style="width: 50px; height: 50px; border-radius: 12px; background: #541A1A; color: #DCC3AA; display: flex; align-items: center; justify-content: center; font-size: 1.6rem;">
        <i class="ph-bold ${data.icon}"></i>
      </div>
      <div>
        <h3 style="font-size: 1.4rem; font-weight: 800; color: #541A1A;">${data.title}</h3>
        <p style="color: #7A2828; font-size: 0.88rem; font-weight: 600;">${data.subtitle}</p>
      </div>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="color: #541A1A; font-size: 1.05rem; margin-bottom: 0.5rem; font-weight: 700;">Project Overview</h4>
      <p style="color: #7A2828; font-size: 0.95rem; line-height: 1.6; font-weight: 500;">${data.overview}</p>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="color: #541A1A; font-size: 1.05rem; margin-bottom: 0.75rem; font-weight: 700;">Key Technical Features</h4>
      <ul style="list-style: none;">
        ${featuresHtml}
      </ul>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="color: #541A1A; font-size: 1.05rem; margin-bottom: 0.6rem; font-weight: 700;">Technologies Used</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${tagsHtml}
      </div>
    </div>

    <div style="display: flex; gap: 1rem; margin-top: 2rem;">
      <button onclick="closeProjectModal()" class="btn-primary" style="width: 100%; justify-content: center;">
        <i class="ph-bold ph-check"></i> Close Details
      </button>
    </div>
  `;

  modal.classList.add('active');
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.remove('active');
}

/* Close modal on outside click */
window.addEventListener('click', (e) => {
  const modal = document.getElementById('project-modal');
  if (e.target === modal) {
    closeProjectModal();
  }
});

/* ==========================================================
   5. CONTACT FORM HANDLER
   ========================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.innerHTML = `<i class="ph-bold ph-spinner spinner" style="animation: spin 1s infinite linear;"></i> Sending...`;
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = `<i class="ph-bold ph-check-circle"></i> Message Sent Successfully!`;
      btn.style.background = '#10B981';
      btn.style.color = '#FFFFFF';
      form.reset();

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.style.background = '';
        btn.style.color = '';
      }, 4000);
    }, 1200);
  });
}
