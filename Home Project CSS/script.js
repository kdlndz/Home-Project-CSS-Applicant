// NAVIGATION
let lastScroll = 0;
const topBar = document.querySelector('.top-bar');

window.addEventListener('scroll', () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    // scrolling DOWN
    topBar.classList.add('hide');
  } else {
    // scrolling UP
    topBar.classList.remove('hide');
  }

  lastScroll = currentScroll;
});

// HERO SECTION
const tabs = document.querySelectorAll('.tab');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelector('.tab.active').classList.remove('active');
        tab.classList.add('active');

        console.log("Selected:", tab.dataset.type); 
        // You can use this value later when connecting to backend
    });
});


// GALLERY
  let currentSlide = 0;

  function autoSlide() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.item-gallery');
    const total = slides.length;

    currentSlide++;

    if (currentSlide >= total) {
      currentSlide = 0;
    }

    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  setInterval(autoSlide, 3000);

  // CONTACT US FORM
  document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Your message has been sent!");
});


