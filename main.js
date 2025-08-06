//Hamburger Icon At Nav Bar

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

hamburgerBtn.addEventListener('click', () => {
  navMenu.classList.toggle('show');
  hamburgerBtn.classList.toggle('active');
});




//Animation Images At Hero Section

  const images = document.querySelectorAll('.hero-image-main');
  let current = 0;

  setInterval(() => {
    images[current].classList.remove('active');
    current = (current + 1) % images.length;
    images[current].classList.add('active');
  }, 3000);




//Filter Product At Products Section

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");

      productCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || category === cardCategory) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });


//For Favoutite Product At Product Card

  document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      if (btn.classList.contains('active')) {
        icon.classList.remove('far'); 
        icon.classList.add('fas');    
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
      }
    });
  });
});



//For Loaded Icon At Product Card

 document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".product-image");

    images.forEach(img => {
      if (img.complete) {
        showImage(img);
      } else {
        img.addEventListener("load", () => showImage(img));
        img.addEventListener("error", () => showImage(img)); 
      }
    });

    function showImage(img) {
      img.style.opacity = 1;
      const loader = img.parentElement.querySelector(".image-loader");
      if (loader) loader.style.display = "none";
    }
  });




  // Animation For Testimonial Cards

    $(function(){
    let $testimonials = $('#testimonial-slider .testimonial');
    let currentIndex = 0;
    let total = $testimonials.length;

    function showTestimonial(index) {
      $testimonials.removeClass('active').css({left: '100%', opacity: 0});
      $testimonials.eq(index).addClass('active').css({left: '0', opacity: 1});
    }

    function nextTestimonial(){
      currentIndex = (currentIndex + 1) % total;
      showTestimonial(currentIndex);
    }

    // Initial show
    showTestimonial(currentIndex);

    // Auto slide every 5 seconds
    setInterval(nextTestimonial, 5000);
  });




//Form Validation  

  const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert("Please fill out all fields.");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid Gmail address (example@gmail.com).");
      return;
    }

    successMessage.style.display = "block";

    form.reset();
  });




  
  
  
