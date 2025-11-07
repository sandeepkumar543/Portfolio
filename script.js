var typed = new Typed(".text", {
    strings: ["Frontend Developer . . ." , "Programmer . . ." , "Web Developer . . ."],
    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
})

// Simple counter animation for .num elements (optional)
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.num');
  const speed = 1000; // duration in ms

  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let start = 0;
    const stepTime = Math.max(20, Math.floor(speed / target));

    const update = () => {
      start += 1;
      counter.textContent = start;
      if (start < target) {
        setTimeout(update, stepTime);
      } else {
        counter.textContent = target;
      }
    };

    // Start counting when element is visible
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (counter.textContent === '0') update();
          obs.unobserve(counter);
        }
      });
    }, { threshold: 0.6 });

    obs.observe(counter);
  });
});
