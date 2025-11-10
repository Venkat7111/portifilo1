'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase().trim();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    const itemCategory = (filterItems[i].dataset.category || "").toLowerCase().trim();

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === itemCategory) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase().trim();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let j = 0; j < pages.length; j++) {
      if (this.innerHTML.toLowerCase() === pages[j].dataset.page) {
        pages[j].classList.add("active");
        navigationLinks[j].classList.add("active");
        window.scrollTo(0, 0);

        // If Blog tab is clicked, re-trigger blog animations
        if (pages[j].dataset.page === "blog") {
          document.querySelectorAll('.c-blog-post .animate').forEach(function(el) {
            el.classList.remove('animate');
            void el.offsetWidth;
            el.classList.add('animate');
          });
        }

      } else {
        pages[j].classList.remove("active");
        navigationLinks[j].classList.remove("active");
      }
    }

  });
}

// Blog Modal Logic
(function() {
  var blogPost = document.querySelector('.c-blog-post');
  if (!blogPost) return;
  var readMoreBtn = blogPost.querySelector('.read-more-btn');
  var modal = blogPost.querySelector('.blog-modal');
  var closeBtn = blogPost.querySelector('.blog-modal-close');
  if (readMoreBtn && modal && closeBtn) {
    readMoreBtn.addEventListener('click', function() {
      modal.classList.add('active');
      // Re-trigger animation in modal
      modal.querySelectorAll('.animate').forEach(function(el) {
        el.classList.remove('animate');
        void el.offsetWidth;
        el.classList.add('animate');
      });
    });
    closeBtn.addEventListener('click', function() {
      modal.classList.remove('active');
    });
    // Optional: close modal when clicking outside content
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }
})();

document.querySelectorAll('.blog-card').forEach(function(card) {
  const btn = card.querySelector('.blog-read-more');
  const excerptContainer = card.querySelector('.blog-excerpt-container');
  btn.addEventListener('click', function() {
    const expanded = excerptContainer.classList.toggle('expanded');
    excerptContainer.classList.toggle('collapsed', !expanded);
    btn.innerHTML = expanded ? 'Read Less <span class="read-more-icon">&#8592;</span>' : 'Read More <span class="read-more-icon">&#8594;</span>';
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const statusDot = document.querySelector('.status-dot');
  if (statusDot) {
    // This function animates the dot in a loop
    function animateDot() {
      // 1. Make the dot visible and reset shrink
      statusDot.classList.remove('shrink');
      statusDot.style.display = 'block';

      // 2. After 1 second, start the shrink animation
      setTimeout(() => {
        statusDot.classList.add('shrink');

        // 3. After the shrink animation (0.3s), hide the dot
        setTimeout(() => {
          statusDot.style.display = 'none';

          // 4. After 0.7s hidden, repeat the cycle
          setTimeout(animateDot, 700);
        }, 300); // Shrink duration (matches CSS)
      }, 1000); // Visible before shrinking
    }

    animateDot();
  }
});