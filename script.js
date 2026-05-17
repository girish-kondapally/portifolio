document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================
       MOBILE MENU TOGGLE
       ========================================== */
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            // Change menu icon between bars and xmark
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars-staggered");
                icon.classList.toggle("fa-xmark");
            }
        });

        // Close mobile menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                const icon = menuToggle.querySelector("i");
                if (icon) {
                    icon.classList.add("fa-bars-staggered");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }

    /* ==========================================
       SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================== */
    const scrollRevealElements = document.querySelectorAll(".scroll-reveal");
    
    if (scrollRevealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    // Once animated, no need to keep observing
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        });

        scrollRevealElements.forEach(el => revealObserver.observe(el));
    }

    /* ==========================================
       ACTIVE LINK HIGHLIGHT ON SCROLL
       ========================================== */
    const sections = document.querySelectorAll("section");
    
    if (sections.length > 0) {
        const activeLinkObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    
                    navLinks.forEach(link => {
                        link.classList.remove("active");
                        if (link.getAttribute("href") === `#${id}`) {
                            link.classList.add("active");
                        }
                    });
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: "-20% 0px -60% 0px"
        });

        sections.forEach(section => activeLinkObserver.observe(section));
    }

    /* ==========================================
       CONTACT FORM SUBMISSION
       ========================================== */
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Simulate form sending
            const btn = contactForm.querySelector("button[type='submit']");
            const originalBtnText = btn.innerHTML;
            
            btn.disabled = true;
            btn.innerHTML = 'Sending <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                // Success feedback
                formFeedback.textContent = "Thank you, Girish! Your message has been sent successfully.";
                formFeedback.className = "form-feedback success";
                
                // Reset form
                contactForm.reset();
                
                // Re-enable button
                btn.disabled = false;
                btn.innerHTML = originalBtnText;

                // Clear message after 5 seconds
                setTimeout(() => {
                    formFeedback.textContent = "";
                    formFeedback.className = "form-feedback";
                }, 5000);

            }, 1500);
        });
    }

    /* ==========================================
       HEADER GLASSMORPHISM SHADOW ON SCROLL
       ========================================== */
    const header = document.querySelector(".header");
    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.style.boxShadow = "var(--shadow-md)";
                header.style.background = "rgba(5, 7, 10, 0.9)";
            } else {
                header.style.boxShadow = "none";
                header.style.background = "rgba(5, 7, 10, 0.7)";
            }
        });
    }
});
