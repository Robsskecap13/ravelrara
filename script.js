//pop up layer awal
window.onload = function () {
  window.scrollTo(0, 0);
  document.body.classList.add("no-scroll");
};

const btnOpen = document.querySelector(".button-text2");
const slideopen = document.querySelector(".header");

btnOpen.addEventListener("click", () => {
  slideopen.classList.add("hide");

  setTimeout(() => {
    slideopen.style.display = "none";
    document.body.classList.remove("no-scroll");
    window.scrollTo(0, 0);
  }, 1000);
});


// Open popup
document.getElementById('openGiftPopup').addEventListener('click', function() {
    document.getElementById('giftPopup').classList.add('active');
});

// Close popup
document.getElementById('closeGiftPopup').addEventListener('click', function() {
    document.getElementById('giftPopup').classList.remove('active');
});

// Copy to clipboard
document.querySelectorAll('.copy-btn-gft').forEach(function(button) {
    button.addEventListener('click', function() {
        const number = this.previousElementSibling.textContent;
        navigator.clipboard.writeText(number).then(() => {
            alert('Copied: ' + number);
        });
    });
});

AOS.init({
      duration: 1000,
      once: false,
    });