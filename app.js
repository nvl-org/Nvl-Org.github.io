/* =========================================
   NVL ORGANIZATION
   MAIN APPLICATION JAVASCRIPT
   VERSION 1.2
========================================= */


// =========================================
// INITIALIZE APPLICATION
// =========================================

document.addEventListener("DOMContentLoaded", function () {


    // =====================================
    // ELEMENT REFERENCES
    // =====================================

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    const currentYear = document.getElementById("currentYear");

    const header = document.querySelector(".site-header");


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    }


    function openMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.add("active");

        menuToggle.innerHTML = "✕";

        menuToggle.setAttribute("aria-expanded", "true");

    }


    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.contains("active");

            if (isOpen) {

                closeMenu();

            } else {

                openMenu();

            }

        });


        // Close menu after selecting a navigation link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMenu();

            });

        });


        // Close menu when clicking outside navigation

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);

            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                closeMenu();

            }

        });


        // Close menu when pressing Escape

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMenu();

                menuToggle.focus();

            }

        });


        // Close menu when screen becomes desktop-sized

        window.addEventListener("resize", function () {

            if (window.innerWidth > 750) {

                closeMenu();

            }

        });

    }



    // =====================================
    // AUTOMATIC COPYRIGHT YEAR
    // =====================================

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }



    // =====================================
    // SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID = this.getAttribute("href");

            if (!targetID || targetID === "#") return;

            let target;

            try {

                target = document.querySelector(targetID);

            } catch (error) {

                return;

            }

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",

                    block: "start"

                });

                // Update browser URL

                if (history.pushState) {

                    history.pushState(null, "", targetID);

                }

            }

        });

    });



    // =====================================
    // HEADER SCROLL EFFECT
    // =====================================

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }


    window.addEventListener("scroll", updateHeader, {

        passive: true

    });


    updateHeader();



    // =====================================
    // PUBLICATION DOWNLOAD FEEDBACK
    // =====================================

    document.querySelectorAll(".button-download").forEach(function (button) {

        button.addEventListener("click", function () {

            const originalText = this.textContent;

            this.textContent = "Preparing Download...";

            const currentButton = this;

            setTimeout(function () {

                currentButton.textContent = originalText;

            }, 1800);

        });

    });



    // =====================================
    // IMAGE ERROR HANDLING
    // =====================================

    document.querySelectorAll("img").forEach(function (image) {

        image.addEventListener("error", function () {

            console.warn(

                "Image could not be loaded:",

                this.getAttribute("src")

            );

        });

    });



    // =====================================
    // EXTERNAL DOWNLOAD LINKS
    // =====================================

    document.querySelectorAll('a[download]').forEach(function (link) {

        link.addEventListener("click", function () {

            console.log(

                "Download requested:",

                this.getAttribute("href")

            );

        });

    });



    // =====================================
    // NATIONAL LEGACY SECTION
    // =====================================

    const legacySection = document.getElementById("national-legacy");

    if (legacySection) {

        console.log("National Legacy section loaded successfully.");

    }



    // =====================================
    // DIGITAL LIFE STORIES LIBRARY
    // =====================================

    const lifeStoriesLibrary = document.getElementById(
        "life-stories-library"
    );

    if (lifeStoriesLibrary) {

        console.log("Life Stories Library section loaded successfully.");

    }



    // =====================================
    // APPLICATION READY
    // =====================================

    console.log("========================================");

    console.log("NVL ORGANIZATION WEBSITE");

    console.log("Version 1.2");

    console.log("Application initialized successfully.");

    console.log("========================================");

});