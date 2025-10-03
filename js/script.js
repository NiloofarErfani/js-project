// header
document.querySelectorAll(".social-icon").forEach(icon => {
  icon.addEventListener("hover", function () {
    this.style.transform = "scale(1.5)";
    setTimeout(() => {
      this.style.transform = "scale(1)";
    }, 500);
  });
});


// section1


let slideIndex = 0;
let autoSlideInterval;

const slides = document.getElementsByClassName("slides");
const dots = document.getElementsByClassName("dots");

function typeText(element, text, speed = 80) {
  element.innerHTML = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

function showImage(n) {
  if (n > slides.length) slideIndex = 1;
  else if (n < 1) slideIndex = slides.length;
  else slideIndex = n;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  const currentSlide = slides[slideIndex - 1];
  currentSlide.style.display = "block";
  dots[slideIndex - 1].classList.add("active");

}


function plusIndex(n) {
  showImage(slideIndex + n);
  resetAutoSlide();
}

function currentSlide(n) {
  showImage(n);
  resetAutoSlide();
}


function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    showImage(slideIndex + 1);
  }, 8000);
}


function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}


window.addEventListener("load", () => {
  showImage(1);
  startAutoSlide();
});


// section2


const imgBx = document.querySelectorAll('.imgBox');


console.log(imgBx);


imgBx.forEach(popup =>

  popup.addEventListener('click', function () {
    popup.classList.toggle('active');
  })
)


// section3

let index = 0;
const slider = document.querySelector(".sliderthird");
const products = document.querySelectorAll(".product");
const visibleProducts = 8;
const totalProducts = products.length;

document.querySelector(".prev").addEventListener("click", () => {
  if (index > 0) {
    index -= visibleProducts;
    updateSlider();
  }
});

document.querySelector(".next").addEventListener("click", () => {
  if (index < totalProducts - visibleProducts) {
    index += visibleProducts;
    updateSlider();
  }
});

function updateSlider() {
  slider.style.transform = `translateX(-${index * (100 / visibleProducts)}%)`;
}


// section4



function goToPage() {
  let btn = document.querySelector(".bg-btn1");
  btn.style.Color = "grey";
  setTimeout(() => {
    window.location.href = "newpage.html";
  }, 500);
}


// section5

document.querySelector(".prev").addEventListener("click", () => {
  if (index > 0) {
    index -= visibleProducts;
    updateSlider();
  }
});

document.querySelector(".next").addEventListener("click", () => {
  if (index < totalProducts - visibleProducts) {
    index += visibleProducts;
    updateSlider();
  }
});

function updateSlider() {
  slider.style.transform = `translateX(-${index * (100 / visibleProducts)}%)`;
}


// section8

const imgBx1 = document.querySelectorAll('.imgBox');


console.log(imgBx);


imgBx.forEach(popup =>

  popup.addEventListener('click', function () {
    popup.classList.toggle('active');
  })
)

// section12

function redirect() {
  window.location.href = "https://www.google.com";
}

// section13

// انتخاب تمام المنت‌هایی که کلاس 'imgBox' دارند و ذخیره در متغیر imgBx
const imgBxfot = document.querySelectorAll('.imgBoxfot');

// چاپ مقدار imgBx در کنسول برای بررسی (می‌بینیم که یک NodeList از تمام imgBoxهاست)
console.log(imgBxfot);

// روی هر المنت imgBox یک حلقه forEach اجرا می‌کنیم
imgBxfot.forEach(popup =>
  // برای هر المنت، یک eventListener اضافه می‌کنیم که وقتی روی آن کلیک شد:
  popup.addEventListener('click', function () {
    // کلاس 'active' را روی همان المنت جا به جا (toggle) کنیم
    popup.classList.toggle('active');
  })
)


// section15

document.getElementById("emailForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const emailInput = document.getElementById("emailInput").value;
  const message = document.getElementById("message");

  if (emailInput.includes("@")) {
    message.innerHTML = "Your email has been confirmed";
    message.style.color = "green";
  } else {
    message.innerHTML = "Your email is invalid.";
    message.style.color = "red";
  }
});
