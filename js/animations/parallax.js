// --- parallax.js ---
import {
    granoDerecha, granoIzquierda, granoIzquierdaExtra, granoIzquierdaExtra2,
    granoCentro, granoDerechaExtra, productFront, productSide,
    aboutText, aboutLeftGrains,
    aboutRightGrains
}
    from "../utils/parallaxUtils.js";

const PARALLAX_SCROLL_LIMIT = 2000;
const PARALLAX_SCROLL_LIMIT_HERO = 900;
const PARALLAX_SCROLL_LIMIT_ABOUT = 1000
export function setupParallax() {

    if (granoDerecha && granoIzquierda) {

        window.addEventListener('scroll', () => {
            let scroll = window.scrollY;
            
            const scrollValue = Math.min(scroll, PARALLAX_SCROLL_LIMIT);
            const scrollValueHero = Math.min(scroll, PARALLAX_SCROLL_LIMIT_HERO);
            const scrollValueAbout = Math.min(scroll, PARALLAX_SCROLL_LIMIT_ABOUT);

            if (scrollValue === 0) {
                granoDerecha.style.transform = "";
                granoIzquierda.style.transform = "";
                granoIzquierdaExtra.style.transform = "";
                granoIzquierdaExtra2.style.transform = "";
                granoCentro.style.transform = "";
                granoDerechaExtra.style.transform = "";
                productFront.style.transform = "";
                return;
            }
            

            const calculatedOpacity = scrollValueAbout / PARALLAX_SCROLL_LIMIT_ABOUT;
            productSide.style.opacity = calculatedOpacity;
            aboutText.style.opacity = calculatedOpacity;
            aboutLeftGrains.style.opacity = calculatedOpacity;
            aboutRightGrains.style.opacity = calculatedOpacity;

            if (scrollValueHero > 0) {


                granoIzquierdaExtra.style.transform = `translateX(${scrollValueHero * -0.2}px) translateY(${scrollValueHero * 0.1}px) `;


                granoDerechaExtra.style.transform = `translateX(${scrollValueHero * 0.3}px) translateY(${scrollValueHero * -0.2}px)`;

                productFront.style.transform = `translateY(${scrollValueHero * -0.2}px) scale(1.05)`;


                granoCentro.style.transform = `scale(${1 + (scrollValueHero * 0.0003)})`;


                granoIzquierdaExtra2.style.transform = `translateY(${scrollValueHero * 0.6}px) translateX(${scrollValueHero * -0.1}px)`;
            }
            if (scrollValueAbout <= 1000){

                aboutLeftGrains.style.transform = ` translateX(${scrollValueAbout * -0.03}px)`
                aboutRightGrains.style.transform = ` translateX(${scrollValueAbout * 0.03}px)`
            }

            if (scrollValue < 1000) {

                if (scrollValue <= 1100) {



                    granoDerecha.style.transform = `translateY(${scrollValue * 0.4}px) translateX(${scrollValue * 0.15}px) scale(${1 + (scrollValue * 0.0002)})`;
                    granoIzquierda.style.transform = `translateY(${scrollValue * 0.59}px) scale(${1 + (scrollValue * 0.0005)})`;

                }

                if (scrollValue > 1100) {
                    granoDerecha.style.transform = `translateY(${scrollValue * 0.7}px) translateX(${scrollValue * 0.08}px) scale(${1 + (scrollValue * 0.0002)})`;
                    granoIzquierda.style.transform = `translateY(${scrollValue * 0.8}px) translateX(${scrollValue * -0.28}px) scale(${1 + (scrollValue * 0.0005)})`;
                }

            } else {

                granoDerecha.style.transform = "";
                granoIzquierda.style.transform = "";
            }
        });
    } else {
        console.error("No se encontraron elementos para el Parallax.");
    }
}