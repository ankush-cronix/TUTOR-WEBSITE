// document.querySelector('DOMContentLoaded',function()
// {
//     const togglebutton = document.querySelector('.navbar .mobile-menu');
//     const mobilemenu = document.querySelector('.navbar .menu-menu-txt');

//     togglebutton.addEventListener('click',function()
// {
//     mobilemenu.classList.toggle('active');
// });

// });

  const toggleButton = document.querySelector('.mobile-menu');
  const mobileMenu = document.querySelector('.navbar .main-menu-txt');

  toggleButton.addEventListener('click', function () {
    mobileMenu.classList.toggle('active');
  });


const counters = document.querySelectorAll(".stars-no h3");
const speed = 200; // Lower = faster

function runCounter(counter) {
  const target = +counter.getAttribute("data-target");
  let count = 0;

  const updateCount = () => {
    const inc = target / speed;

    if (count < target) {
      count += inc;
      counter.innerText = Math.ceil(count);
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target + (target >= 2000 ? '+' : '');
    }
  };

  updateCount();
}

// Use IntersectionObserver to trigger counter on scroll
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      observer.unobserve(entry.target); // Remove if you want it to trigger every time
    }
  });
}, {
  threshold: 0.5 // Run when 50% visible
});

counters.forEach(counter => {
  observer.observe(counter);
});


