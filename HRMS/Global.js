window.addEventListener("load", () => {
  const track = document.getElementById("carouselTrack");
  const speed = 1;

  let position = 0;
  let isHovering = false;

  function animate() {
    if (!isHovering) {
      position -= speed;
      track.style.transform = `translateX(${position}px)`;

      const first = track.children[0];
      const firstWidth =
        first.offsetWidth + (parseInt(getComputedStyle(track).gap) || 0);

      if (-position >= firstWidth) {
        track.appendChild(first);
        position += firstWidth;
        track.style.transform = `translateX(${position}px)`;
      }
    }

    requestAnimationFrame(animate);
  }

  animate();

  track.addEventListener("mouseenter", () => (isHovering = true));
  track.addEventListener("mouseleave", () => (isHovering = false));
});

//Counting Features//

const counter = document.querySelector(".stats-number");
const target = 10000;
const duration = 2000;
const frameRate = 60;

let started = false;

function startCounter() {
  if (started) return;
  started = true;

  const totalFrames = Math.round((duration / 1000) * frameRate);
  let frame = 0;

  const countAnimation = setInterval(() => {
    frame++;
    const progress = frame / totalFrames;
    const currentCount = Math.round(target * progress);

    counter.textContent = currentCount.toLocaleString() + "+";

    if (frame === totalFrames) {
      clearInterval(countAnimation);
      counter.textContent = target.toLocaleString() + "+";
    }
  }, duration / totalFrames);
}

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) startCounter();
    });
  },
  { threshold: 0.4 }
);

observer.observe(counter);

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Header animations
gsap.from(".logo", {
    duration: 1,
    opacity: 100,
    y: -30,
    ease: "power3.out"
});

gsap.from(".download-btn-header", {
    duration: 1,
    opacity: 100,
    x: 30,
    ease: "power3.out",
    delay: 0.2
});

// Main content animations
gsap.from(".main-title", {
    duration: 1.2,
    opacity: 0,
    y: 50,
    ease: "power3.out",
    delay: 0.3
});

gsap.from(".description", {
    duration: 1.2,
    opacity: 0,
    y: 30,
    ease: "power3.out",
    delay: 0.5
});

gsap.from("#contentRight", {
    duration: 1.2,
    opacity: 0,
    x: 50,
    ease: "power3.out",
    delay: 0.4
});

// Download section animation with ScrollTrigger
gsap.from(".download-section", {
    duration: 1,
    opacity: 0,
    y: 30,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".download-section",
        start: "top 80%",
        toggleActions: "play none none none"
    }
});

// Download section main animation
gsap.from(".download-section-main", {
    duration: 1.2,
    opacity: 100,
    y: 50,
    ease: "power3.out",
    delay: 0.8,
    onComplete: function() {
    }
});

// Button hover animations
const buttons = document.querySelectorAll('.store-btn, .download-btn-header, .store-btn-main');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    button.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

// Button click handlers (optional - add your download links here)
document.getElementById('headerDownloadBtn').addEventListener('click', function() {
    // Scroll to download section
    document.querySelector('.download-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
});

document.getElementById('playStoreBtn').addEventListener('click', function() {
    // Add your Play Store link here
    console.log('Play Store button clicked');
    // window.open('YOUR_PLAY_STORE_LINK', '_blank');
});

document.getElementById('appStoreBtn').addEventListener('click', function() {
    // Add your App Store link here
    console.log('App Store button clicked');
    // window.open('YOUR_APP_STORE_LINK', '_blank');
});

// Main download section button handlers
document.getElementById('playStoreBtnMain').addEventListener('click', function() {
    console.log('Play Store Main button clicked');
    // window.open('YOUR_PLAY_STORE_LINK', '_blank');
});

document.getElementById('appStoreBtnMain').addEventListener('click', function() {
    console.log('App Store Main button clicked');
    // window.open('YOUR_APP_STORE_LINK', '_blank');
});


  gsap.from(".sakhi-title", {
    opacity: 0,
    y: -40,
    duration: 1
  });

  gsap.from(".phone-img", {
    opacity: 0,
    y: 60,
    duration: 1,
    stagger: 0.25,
    ease: "power3.out"
  });

  gsap.from(".badge-box", {
    opacity: 0,
    x: -40,
    stagger: 0.15,
    duration: 0.9
  });

  gsap.from(".quote-card", {
    opacity: 0,
    scale: 0.9,
    duration: 1,
    delay: 0.3
  });

 