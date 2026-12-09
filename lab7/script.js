// 4. AUTOMATIC SLIDESHOW
let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }    
    slides[slideIndex - 1].style.display = "block";  
    setTimeout(showSlides, 3000); // Tukar gambar setiap 3 saat
}

// 6. PROGRESS BAR ANIMATION
function animateProgressBars() {
    const bars = document.querySelectorAll(".progress-fill");
    bars.forEach(bar => {
        const target = bar.getAttribute("data-target");
        bar.style.width = target;
        bar.textContent = target;
    });
}

// Jalankan animasi progress bar bila halaman dimuatkan & bila butang ditekan
window.addEventListener("load", animateProgressBars);
document.getElementById("animateProgressBtn").addEventListener("click", () => {
    const bars = document.querySelectorAll(".progress-fill");
    bars.forEach(bar => {
        bar.style.width = "0%";
        bar.textContent = "0%";
    });
    setTimeout(animateProgressBars, 200);
});

// 7. COLLAPSIBLE SECTION
const collapsibles = document.getElementsByClassName("collapsible");

for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function() {
        this.classList.toggle("active");
        const content = this.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        } 
    });
}

// 2. FORM SUBMISSION FEEDBACK
function handleLogin(event) {
    event.preventDefault();
    alert("Login successful! Welcome to the Member Portal.");
}