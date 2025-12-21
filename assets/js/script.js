'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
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

    let selectedValue = this.innerText.toLowerCase();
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

// Form is now active by default since we removed the disabled attribute from HTML



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}



// video modal
const videoModal = document.querySelector("[data-video-modal]");
const videoOverlay = document.querySelector("[data-video-overlay]");
const videoCloseBtn = document.querySelector("[data-video-close]");
const videoIframe = document.querySelector("[data-video-iframe]");
const videoLinks = document.querySelectorAll("[data-video-id]");

const openVideoModal = function(videoId) {
  let videoSrc = "";
  
  // Check if it's a Google Drive video
  if (videoId.startsWith("gdrive-")) {
    const driveId = videoId.replace("gdrive-", "");
    videoSrc = `https://drive.google.com/file/d/${driveId}/preview`;
  } else {
    // YouTube video
    videoSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  }
  
  videoIframe.src = videoSrc;
  videoModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

const closeVideoModal = function() {
  videoModal.classList.remove("active");
  videoIframe.src = "";
  document.body.style.overflow = "";
}

for (let i = 0; i < videoLinks.length; i++) {
  videoLinks[i].addEventListener("click", function(e) {
    e.preventDefault();
    const videoId = this.getAttribute("data-video-id");
    openVideoModal(videoId);
  });
}

videoCloseBtn.addEventListener("click", closeVideoModal);
videoOverlay.addEventListener("click", closeVideoModal);

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape" && videoModal.classList.contains("active")) {
    closeVideoModal();
  }
});
