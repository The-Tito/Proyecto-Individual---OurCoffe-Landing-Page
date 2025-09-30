import { animation } from "./animations/animations.js";
import { setupParallax } from "./animations/parallax.js";
import { formSubmit } from "./emailConfig.js";

import { sendToWhatsapp } from "./whatsapp.js";

document.addEventListener('DOMContentLoaded', () => {



    document.body.classList.add('no-scroll');
    animation();
    setupParallax();
    formSubmit();
    // const form = document.querySelector('.contact-form-side form');
    // if (form) {
    //     form.addEventListener('submit', (event) => {
    //         event.preventDefault();
    //         sendToWhatsapp();
    //         form.reset();
    //         console.log("Formulario enviado a WhatsApp.");
    //     });
    // }



    // --- FUNCIÓN DE SCROLL SUAVE PERSONALIZADA ---
    function customSmoothScroll(targetElement, duration = 800) {
        const startPosition = window.pageYOffset;
        const headerOffset = document.querySelector('header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    }




    const mainNav = document.getElementById('main-nav');
    if (mainNav) {
        
        mainNav.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault(); 

                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                console.log(`Clic en enlace: ${targetId}`);

                if (targetElement) {
               
                    customSmoothScroll(targetElement);
                } else {
                    console.error(`Error: Elemento de destino '${targetId}' no encontrado.`);
                }
            });
        });
    } else {
        console.warn("Navbar con ID 'main-nav' no encontrado.");
    }


    const animationUnlockDelay = 2000;
    setTimeout(() => {
        document.body.classList.remove('no-scroll');
        
    }, animationUnlockDelay);
});