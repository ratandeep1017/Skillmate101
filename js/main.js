// ── SKILLMATE MAIN JS ──

document.addEventListener('DOMContentLoaded', () => {

  // ── NAVBAR SCROLL ──
  const navbar = document.getElementById('mainNav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
    // Mark active nav link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.includes(currentPage)) link.classList.add('active');
    });
  }

  // ── FADE UP ANIMATION ──
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), entry.target.dataset.delay || 0);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach((el, i) => {
      el.dataset.delay = i * 80;
      observer.observe(el);
    });
  }

  // ── TABS ──
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-tab-group]');
      if (!group) return;
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      group.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = group.querySelector(`#${btn.dataset.tab}`);
      if (target) target.classList.add('active');
    });
  });

  // ── AUTH TOGGLE ──
  const authToggleBtns = document.querySelectorAll('.auth-toggle-btn');
  authToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      authToggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.target;
      document.querySelectorAll('.auth-form').forEach(f => {
        f.style.display = f.id === target ? 'block' : 'none';
      });
    });
  });

  // ── CATEGORY PILLS ──
  document.querySelectorAll('.cat-pill[data-filter]').forEach(pill => {
    pill.addEventListener('click', () => {
      pill.closest('.cat-pills-wrap')?.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      document.querySelectorAll('[data-category]').forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.parentElement.style.display = '';
        } else {
          card.parentElement.style.display = 'none';
        }
      });
    });
  });

  // ── SEARCH ──
  const searchInput = document.getElementById('serviceSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase();
      document.querySelectorAll('.service-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.closest('[data-searchable]').style.display = text.includes(q) ? '' : 'none';
      });
    });
  }

  // ── AI MENTOR CHAT ──
  const aiForm = document.getElementById('aiChatForm');
  if (aiForm) {
    const messagesWrap = document.getElementById('aiMessages');
    const aiInput = document.getElementById('aiInput');

    const responses = {
      default: "I can help you write a great service proposal, suggest pricing for your skill, or answer any platform questions. What do you need?",
      proposal: "Here's a professional proposal template:\n\n\"Hi! I'm [Your Name], a [Year] student at [College] specializing in [Skill]. I've reviewed your requirement and I'm confident I can deliver [what you'll do] within [timeline]. Here's my approach: [brief plan]. My starting price is ₹[amount]. Looking forward to working with you!\"",
      pricing: "For Indian student freelancers, here's typical pricing:\n• Logo Design: ₹500–₹2,500\n• Website (static): ₹1,500–₹8,000\n• Video Editing (1min): ₹300–₹1,500\n• Content Writing: ₹100–₹400/article\n• Tutoring: ₹150–₹500/hr\n\nStart at the lower end and raise prices after 5+ reviews!",
      collab: "The Collab feature lets you team up with other students! Go to any student's profile and click 'Collab' to send a collaboration request. You can split earnings and build a combined portfolio.",
    };

    function addMessage(text, type) {
      const msg = document.createElement('div');
      msg.className = `ai-msg ${type}`;
      msg.textContent = text;
      messagesWrap.appendChild(msg);
      messagesWrap.scrollTop = messagesWrap.scrollHeight;
    }

    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = aiInput.value.trim();
      if (!val) return;
      addMessage(val, 'user');
      aiInput.value = '';

      setTimeout(() => {
        const lv = val.toLowerCase();
        let reply = responses.default;
        if (lv.includes('proposal') || lv.includes('pitch')) reply = responses.proposal;
        else if (lv.includes('pric') || lv.includes('rate') || lv.includes('charge') || lv.includes('how much')) reply = responses.pricing;
        else if (lv.includes('collab') || lv.includes('team')) reply = responses.collab;
        addMessage(reply, 'bot');
      }, 700);
    });
  }

  // ── COUNTER ANIMATION ──
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = Math.floor(current).toLocaleString('en-IN') + (el.dataset.suffix || '');
        }, 16);
        obs.unobserve(el);
      }
    });
    obs.observe(el);
  });

  // ── STAR RATING UI ──
  document.querySelectorAll('.star-rating-input').forEach(wrap => {
    const stars = wrap.querySelectorAll('.star-btn');
    stars.forEach((star, i) => {
      star.addEventListener('mouseenter', () => {
        stars.forEach((s, j) => s.classList.toggle('hovered', j <= i));
      });
      star.addEventListener('click', () => {
        stars.forEach((s, j) => s.classList.toggle('selected', j <= i));
        wrap.dataset.rating = i + 1;
      });
    });
    wrap.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.remove('hovered'));
    });
  });

  // ── MOBILE SIDEBAR TOGGLE ──
  const sidebarToggle = document.getElementById('sidebarToggle');
  const dashSidebar = document.querySelector('.dash-sidebar');
  if (sidebarToggle && dashSidebar) {
    sidebarToggle.addEventListener('click', () => {
      dashSidebar.style.display = dashSidebar.style.display === 'block' ? 'none' : 'block';
    });
  }

  // ── TOAST ──
  window.showToast = (msg, type = 'success') => {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position:fixed; bottom:2rem; right:2rem; z-index:9999;
      background:${type === 'success' ? 'var(--accent-4)' : type === 'error' ? 'var(--accent-2)' : 'var(--accent)'};
      color:#fff; padding:0.75rem 1.5rem; border-radius:12px;
      font-family:'Syne',sans-serif; font-weight:600; font-size:0.88rem;
      box-shadow:0 8px 30px rgba(0,0,0,0.3); transform:translateY(20px);
      opacity:0; transition:all 0.3s ease;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '1'; toast.style.transform = 'translateY(0)'; }, 50);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  // ── FORM VALIDATION ──
  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;
      requiredFields.forEach(field => {
        field.style.borderColor = field.value.trim() ? '' : 'var(--accent-2)';
        if (!field.value.trim()) valid = false;
      });
      if (valid) {
        const btn = form.querySelector('[type=submit]');
        const orig = btn.textContent;
        btn.textContent = 'Please wait...';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = orig;
          btn.disabled = false;
          showToast(form.dataset.successMsg || 'Saved successfully!');
        }, 1200);
      }
    });
  });

});
