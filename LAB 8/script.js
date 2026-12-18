
/* =====================================================
   FUTURETECH SOLUTIONS
   Main JavaScript
   ===================================================== */


/* 01. CONTACT FORM SUBMISSION */

const contactForm = document.getElementById("contactForm");

const successMessage = document.getElementById("successMessage");


if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent default form submission
        event.preventDefault();

        // Get form information
        const name = document.getElementById("name").value;

        const email = document.getElementById("email").value;

        const subject = document.getElementById("subject").value;

        const message = document.getElementById("message").value;


        // Check whether all fields are filled
        if (
            name.trim() === "" ||
            email.trim() === "" ||
            subject === "" ||
            message.trim() === ""
        ) {

            alert("Please complete all fields.");

            return;

        }


        // Display success message
        successMessage.classList.remove("d-none");

        // Reset contact form
        contactForm.reset();

        // Scroll to success message
        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}


/* 02. MOBILE NAVIGATION */

const navLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);

const navbarMenu = document.getElementById("navbarNav");


navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // Check whether navigation menu is expanded
        if (navbarMenu.classList.contains("show")) {

            // Close mobile navigation menu
            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            );

            collapse.hide();

        }

    });

});


/* 03. CONSOLE MESSAGE */

console.log("FutureTech Solutions Website Loaded Successfully!");
