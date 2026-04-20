document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const liveActivityText = document.getElementById('liveActivityText');
  const trustMeterFill = document.getElementById('trustMeterFill');
  const trustValue = document.getElementById('trustValue');
  const policyStatus = document.getElementById('policyStatus');
  const floatingProfile = document.getElementById('userProfile');

  const pulseDot = document.querySelector('.pulse-dot');

  // Intersection Observer for Scroll Animations & Status Updates
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -40% 0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Add visible class for CSS transitions
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Dynamic Widget Update logic based on scroll position
        const statusText = entry.target.getAttribute('data-statustext');
        const score = entry.target.getAttribute('data-score');
        
        if (statusText) {
          liveActivityText.textContent = statusText;
          
          // Color change based on specific states
          if (statusText.includes("Payout")) {
             liveActivityText.style.color = 'var(--color-electric-green)';
             pulseDot.style.backgroundColor = 'var(--color-electric-green)';
             pulseDot.style.boxShadow = '0 0 10px var(--color-electric-green)';
          } else {
             liveActivityText.style.color = 'var(--text-main)';
             pulseDot.style.backgroundColor = 'var(--color-neon-blue)';
             pulseDot.style.boxShadow = '0 0 10px var(--color-neon-blue)';
          }
        }
        
        if (score) {
          animateValue(trustValue, parseInt(trustValue.textContent), parseInt(score), 1000);
          trustMeterFill.style.width = score + '%';
          
          if(score >= 98) {
             policyStatus.textContent = "Auto Generated & Active";
             document.querySelector('.status-icon').innerHTML = "✅";
             document.querySelector('.insurance-status strong').style.color = 'var(--color-electric-green)';
          } else {
             policyStatus.textContent = "Global Coverage Idle";
             document.querySelector('.status-icon').innerHTML = "🛡️";
             document.querySelector('.insurance-status strong').style.color = 'var(--text-main)';
          }
        }
      }
    });
  }, observerOptions);

  timelineSteps.forEach(step => observer.observe(step));
  
  // Observe Hero to reset
  const heroObserver = new IntersectionObserver((entries) => {
      if(entries[0].isIntersecting) {
          liveActivityText.textContent = "Idle Mode...";
          liveActivityText.style.color = 'var(--text-main)';
          pulseDot.style.backgroundColor = 'var(--color-neon-blue)';
          pulseDot.style.boxShadow = '0 0 10px var(--color-neon-blue)';
          trustMeterFill.style.width = '85%';
          trustValue.textContent = '85';
          policyStatus.textContent = "Global Coverage";
          document.querySelector('.status-icon').innerHTML = "🛡️";
      }
  }, { threshold: 0.5 });
  heroObserver.observe(document.querySelector('.hero-split'));


  // Number animation utility
  function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      obj.innerHTML = Math.floor(progress * (end - start) + start);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // Float animation physics based on mouse movement (Parallax)
  document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 50;
    const y = (window.innerHeight / 2 - e.pageY) / 50;
    
    if(floatingProfile) {
        floatingProfile.style.transform = `translate(${x}px, ${y}px)`;
    }
  });

  /* --- Interactive Entry Experience --- */
  
  // Custom cursor
  const cursor = document.getElementById('custom-cursor');
  document.addEventListener('mousemove', (e) => {
    if(cursor) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }
  });

  const introOverlay = document.getElementById('intro-overlay');
  const aiPopup = document.getElementById('aiPopup');
  const chatArea = document.getElementById('chatArea');
  const choicesContainer = document.getElementById('choicesContainer');
  const demoSequence = document.getElementById('demoSequence');
  const exploreBtn = document.getElementById('exploreBtn');
  const mainCta = document.getElementById('mainCta');

  // Trigger popup after 2 seconds
  setTimeout(() => {
    aiPopup.classList.add('visible');
    runBotDialogue();
  }, 1000);

  async function runBotDialogue() {
    await showTyping();
    addChat("Hi 👋 I’m your invisible insurance assistant.");
    await showTyping(1500);
    addChat("You don’t need to choose insurance anymore… I do it for you.");
    await showTyping(1000);
    addChat("Try a live scenario?");
    choicesContainer.style.display = 'flex';
  }

  function showTyping(ms = 1000) {
    return new Promise(resolve => {
      const typingNode = document.createElement('div');
      typingNode.className = 'chat-msg';
      typingNode.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
      chatArea.appendChild(typingNode);
      setTimeout(() => {
        chatArea.removeChild(typingNode);
        resolve();
      }, ms);
    });
  }

  function addChat(text) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg';
    msg.innerText = text;
    chatArea.appendChild(msg);
  }

  // Handle choice clicks
  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const scenario = e.target.getAttribute('data-scenario');
      choicesContainer.style.display = 'none';
      await showTyping(500);
      chatArea.innerHTML = ''; // clear chat
      demoSequence.style.display = 'flex';
      
      const seq1 = document.getElementById('seq1');
      const seq2 = document.getElementById('seq2');
      const seq3 = document.getElementById('seq3');
      const seq4 = document.getElementById('seq4');

      let actionText = "";
      if (scenario === 'cab') actionText = "Booking Cab...";
      if (scenario === 'travel') actionText = "Booking Flight to Paris...";
      if (scenario === 'phone') actionText = "Checkout: iPhone 16 Pro...";
      
      // Step 1
      seq1.innerText = actionText;
      seq1.classList.add('visible');
      await sleep(1000);
      seq1.innerText += "\nAI scanning location, weather, time...";
      
      // Step 2
      await sleep(1500);
      seq2.innerText = `Risk detected: Medium \n→ Coverage Activated ₹12`;
      seq2.classList.add('visible');
      
      // Step 3
      await sleep(2000);
      seq3.innerText = "⚠️ Incident detected.";
      seq3.classList.add('visible');
      await sleep(500);
      seq3.innerText += "\nProcessing claim...";
      
      // Step 4
      await sleep(1500);
      seq4.innerText = "₹5000 credited instantly ✅";
      seq4.classList.add('visible');
      
      // Reveal Explore
      await sleep(1000);
      exploreBtn.style.display = 'block';
    });
  });

  exploreBtn.addEventListener('click', () => {
    introOverlay.classList.add('fade-out');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      introOverlay.style.display = 'none';
      mainCta.classList.add('revealed');
    }, 1000);
  });

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  /* --- Particle Engine Background --- */
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  for(let i=0; i<80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: Math.random() * -1 - 0.5, // Move up
      size: Math.random() * 2,
      opacity: Math.random() * 0.5 + 0.2
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for(let p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      
      if(p.y < 0) p.y = canvas.height;
      if(p.x < 0) p.x = canvas.width;
      if(p.x > canvas.width) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 240, 255, ${p.opacity})`;
      ctx.fill();
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

});
