// Loader
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }
    }, 800);
});

// Typed.js Animation
if (document.querySelector(".typing")) {
    new Typed(".typing", {
        strings: [
            "Web Developer",
            "Frontend Developer",
            "JavaScript Developer",
            "UI/UX Enthusiast"
        ],
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1400,
        loop: true
    });
}

// Scroll Top Button & Scroll Progress Bar
const topBtn = document.getElementById("topBtn");
const progressBar = document.getElementById("progress-bar");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

    if (topBtn) {
        topBtn.style.display = scrollTop > 400 ? "flex" : "none";
    }

    // Scrollspy active link update
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

if (topBtn) {
    topBtn.onclick = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
}

// Mobile Hamburger Menu Toggle
const mobileToggle = document.getElementById("mobile-toggle");
const navbar = document.querySelector(".navbar");

if (mobileToggle && navbar) {
    mobileToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
        const icon = mobileToggle.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
            const icon = mobileToggle.querySelector("i");
            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }
        });
    });
}

// Certificate Modal Preview Lightbox
const certModal = document.getElementById("cert-modal");
const certModalImg = document.getElementById("cert-modal-img");
const certModalTitle = document.getElementById("cert-modal-title");
const certModalDownload = document.getElementById("cert-modal-download");
const certModalClose = document.getElementById("cert-modal-close");

function openCertModal(imageSrc, title, downloadSrc) {
    if (certModal && certModalImg && certModalTitle) {
        certModalImg.src = imageSrc;
        certModalTitle.textContent = title;
        if (certModalDownload) {
            certModalDownload.href = downloadSrc || imageSrc;
        }
        certModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeCertModal() {
    if (certModal) {
        certModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

if (certModalClose) {
    certModalClose.addEventListener("click", closeCertModal);
}

if (certModal) {
    certModal.addEventListener("click", (e) => {
        if (e.target === certModal) {
            closeCertModal();
        }
    });
}

// ESC key to close modal
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeCertModal();
    }
});

// Attach event listeners to Certificate Buttons
document.addEventListener("DOMContentLoaded", () => {
    const certBtns = document.querySelectorAll(".btn-view-cert");
    certBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const imageSrc = btn.getAttribute("data-cert-img");
            const title = btn.getAttribute("data-cert-title");
            const downloadSrc = btn.getAttribute("data-cert-download");
            if (imageSrc) {
                openCertModal(imageSrc, title, downloadSrc);
            }
        });
    });

    // Contact Form Submission Handler
    const contactForm = document.querySelector(".contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputs = contactForm.querySelectorAll("input");
            const name = inputs[0]?.value || "";
            const email = inputs[1]?.value || "";
            const subject = inputs[2]?.value || "Portfolio Inquiry";
            const message = contactForm.querySelector("textarea")?.value || "";

            const mailtoUrl = `mailto:alirazarahin@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
            window.location.href = mailtoUrl;

            alert("Thank you, " + name + "! Opening your email client to send the message.");
            contactForm.reset();
        });
    }
});