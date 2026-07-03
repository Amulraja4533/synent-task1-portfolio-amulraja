/**
 * Amul Raja - Portfolio JavaScript Engine
 * Dynamic effects, custom animations, form handling, and interactive components.
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initMobileMenu();
  initHeaderScroll();
  initTypingEffect();
  initScrollAnimations();
  initSkillTabs();
  initProjectFilters();
  initContactForm();
  initScrollToTop();
  initMouseParallax();
});

/* ==========================================================================
   1. Preloader Animation
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressFill = document.querySelector('.loader-progress-fill');
  const percentageText = document.querySelector('.loader-percentage');
  
  if (!preloader || !progressFill || !percentageText) return;
  
  let progress = 0;
  const duration = 1500; // Total loading time in ms
  const interval = 15; // Speed of progress increments
  const steps = duration / interval;
  const increment = 100 / steps;
  
  document.body.classList.add('loading');
  
  const timer = setInterval(() => {
    progress += increment;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      
      // Complete preloader fadeout
      setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.classList.remove('loading');
      }, 300);
    }
    
    progressFill.style.width = `${progress}%`;
    percentageText.textContent = `${Math.floor(progress)}%`;
  }, interval);
}

/* ==========================================================================
   2. Mobile Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');
  
  if (!toggle || !navLinks) return;
  
  const toggleMenu = () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.classList.toggle('loading'); // Disable back scrolling while active
  };
  
  toggle.addEventListener('click', toggleMenu);
  
  // Close menu when a link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================================================
   3. Header Sticky state & Scroll tracking
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;
  
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Run once on load
}

/* ==========================================================================
   4. Typing Effect for Hero Title
   ========================================================================== */
function initTypingEffect() {
  const target = document.querySelector('.typed-text');
  if (!target) return;
  
  const roles = [
    'AI & Full Stack Web Developer',
    'Software Engineer',
    'Problem Solver',
    'Tech Innovator'
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  
  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40; // Deletion is faster
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80; // Normal typing speed
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
      // Finished typing full word
      typingSpeed = 2000; // Pause at the end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Finished deleting word
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Small delay before typing next
    }
    
    setTimeout(type, typingSpeed);
  }
  
  // Kickstart after preloader fades out
  setTimeout(type, 1800);
}

/* ==========================================================================
   5. Scroll Animation & Interactive Progress Bars
   ========================================================================== */
function initScrollAnimations() {
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const navItems = document.querySelectorAll('.nav-links li');
  const sections = document.querySelectorAll('section');
  
  // IntersectionObserver for elements fade-in
  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        elementObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  animateElements.forEach(el => elementObserver.observe(el));
  
  // IntersectionObserver specifically for animating skill progress bars
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const widthVal = fill.getAttribute('data-level');
        fill.style.width = widthVal;
        skillObserver.unobserve(fill);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -20px 0px'
  });
  
  skillBars.forEach(bar => skillObserver.observe(bar));
  
  // Highlight active section link in Navigation
  const activeSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navItems.forEach(item => {
          item.classList.remove('active');
          const link = item.querySelector('a');
          if (link && link.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4 // Trigger when 40% of the section is visible
  });
  
  sections.forEach(section => activeSectionObserver.observe(section));
  
  // Smooth Scroll offset adjustment
  document.querySelectorAll('.nav-links a, .hero-buttons a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ==========================================================================
   6. Skills Category Tabs
   ========================================================================== */
function initSkillTabs() {
  const tabs = document.querySelectorAll('.skills-tab-btn');
  const panes = document.querySelectorAll('.skills-pane');
  
  if (tabs.length === 0 || panes.length === 0) return;
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Deactivate active tab
      tabs.forEach(t => t.classList.remove('active'));
      // Activate clicked tab
      tab.classList.add('active');
      
      const targetPaneId = tab.getAttribute('data-tab');
      
      // Switch Pane
      panes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.getAttribute('id') === targetPaneId) {
          pane.classList.add('active');
          
          // Force reflow and re-trigger skill fills inside this tab pane
          const fills = pane.querySelectorAll('.skill-bar-fill');
          fills.forEach(fill => {
            // Reset to 0 then animate again
            fill.style.width = '0%';
            setTimeout(() => {
              const val = fill.getAttribute('data-level');
              fill.style.width = val;
            }, 50);
          });
        }
      });
    });
  });
}

/* ==========================================================================
   7. Projects Filter
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project-card');
  
  if (filterBtns.length === 0 || projects.length === 0) return;
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active btn
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      projects.forEach(project => {
        const categories = project.getAttribute('data-category').split(' ');
        
        // Hide card first for transition feel
        project.style.opacity = '0';
        project.style.transform = 'scale(0.9) translateY(15px)';
        
        setTimeout(() => {
          if (filterValue === 'all' || categories.includes(filterValue)) {
            project.style.display = 'flex';
            // Reflow
            project.offsetHeight;
            project.style.opacity = '1';
            project.style.transform = 'scale(1) translateY(0)';
          } else {
            project.style.display = 'none';
          }
        }, 200);
      });
    });
  });
}

/* ==========================================================================
   8. Contact Form Handling (Submit Simulation)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const notification = document.getElementById('form-success-notification');
  const resetBtn = document.getElementById('btn-close-notification');
  
  if (!form || !notification) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Quick validation
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    
    if (!name || !email || !message) {
      return;
    }
    
    // Simulate API processing state on button
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending message...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      // Reset button state
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      
      // Trigger glassmorphic success overlay modal
      notification.classList.add('active');
      
      // Clear form input fields
      form.reset();
    }, 1200);
  });
  
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      notification.classList.remove('active');
    });
  }
}

/* ==========================================================================
   9. Scroll To Top Button
   ========================================================================== */
function initScrollToTop() {
  const btn = document.getElementById('btn-scroll-top');
  if (!btn) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
  
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   10. Ambient Glow & Mouse Parallax Movement
   ========================================================================== */
function initMouseParallax() {
  const blobs = document.querySelectorAll('.glow-blob');
  
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    // Subtle parallax shift
    blobs.forEach((blob, index) => {
      const factor = (index + 1) * 0.015;
      const offsetX = (window.innerWidth / 2 - x) * factor;
      const offsetY = (window.innerHeight / 2 - y) * factor;
      
      // Add subtle shift to current animation offset
      blob.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });
  });
}
